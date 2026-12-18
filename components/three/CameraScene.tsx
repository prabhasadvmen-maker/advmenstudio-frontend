"use client";

import { Canvas } from "@react-three/fiber";
import {
  AdaptiveDpr,
  Environment,
  Lightformer,
  PerspectiveCamera,
  Preload,
} from "@react-three/drei";
import { useEffect, useRef, useState } from "react";
import { CinemaCamera } from "./CinemaCamera";
import { SceneFallback } from "./SceneFallback";
import { SceneBoundary } from "./SceneBoundary";
import { useIsMobile, usePrefersReducedMotion } from "@/lib/hooks";
import { hasWebGL } from "@/lib/webgl";

/**
 * Hero 3D stage.
 *
 * - Lighting is built from in-scene Lightformers, so nothing is fetched from an
 *   external CDN at runtime.
 * - Mobile gets a lighter pass: lower DPR, no contact shadows, smaller rig.
 * - Reduced-motion visitors get a still frame (frameloop="demand").
 */
export function CameraScene() {
  const pointer = useRef({ x: 0, y: 0 });
  const scroll = useRef(0);
  const wrapper = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  // The hero is the only thing the GL context draws for; once it has scrolled
  // away there is no reason to keep rendering 60 frames a second.
  const [inView, setInView] = useState(true);

  const isMobile = useIsMobile();
  const reduced = usePrefersReducedMotion();
  const [supported, setSupported] = useState(true);

  useEffect(() => {
    const id = window.setTimeout(() => setSupported(hasWebGL()), 0);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    const el = wrapper.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0,
    });
    io.observe(el);
    return () => io.disconnect();
  }, [supported]);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.current = {
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: (e.clientY / window.innerHeight) * 2 - 1,
      };
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        const el = wrapper.current;
        if (el) {
          const h = el.offsetHeight || window.innerHeight;
          scroll.current = Math.min(1, Math.max(0, window.scrollY / h));
        }
        frame = 0;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  if (!supported) return <SceneFallback />;

  return (
    <div ref={wrapper} className="absolute inset-0" aria-hidden>
      {/* Soft CSS grounding shadow — cheaper and cleaner than a shadow plane. */}
      <div className="pointer-events-none absolute bottom-[16%] left-1/2 h-20 w-[58%] -translate-x-1/2 rounded-[50%] bg-ink/12 blur-3xl" />

      {/* Still frame holds the space until the GL context is live. */}
      {!ready ? <SceneFallback /> : null}

      <div
        className="absolute inset-0"
        data-ready={ready ? "true" : "false"}
        style={{
          opacity: ready ? 1 : 0,
          transition: "opacity 1.2s cubic-bezier(0.16,1,0.3,1)",
        }}
      >
      <Canvas
        dpr={isMobile ? [1, 1.25] : [1, 1.5]}
        gl={{
          antialias: !isMobile,
          alpha: true,
          powerPreference: "high-performance",
        }}
        frameloop={reduced || !inView ? "demand" : "always"}
        shadows={!isMobile}
        onCreated={() => setReady(true)}
      >
        <PerspectiveCamera
          makeDefault
          position={isMobile ? [0, 0.15, 7.4] : [0.5, 0.45, 11.4]}
          fov={isMobile ? 36 : 31}
        />

        {/* key / fill / rim */}
        <ambientLight intensity={0.85} />
        <directionalLight
          position={[5, 7, 6]}
          intensity={2.9}
          castShadow={!isMobile}
          shadow-mapSize={[512, 512]}
          shadow-bias={-0.0005}
        />
        <directionalLight position={[-6, 3, 2]} intensity={1.15} color="#dde4ee" />
        <pointLight position={[-3.4, -1.6, 3.6]} intensity={19} color="#ff6500" distance={13} />
        <pointLight position={[3.8, 2.6, -2.2]} intensity={12} color="#ff8a00" distance={13} />
        <spotLight
          position={[0, 6.5, 4]}
          angle={0.5}
          penumbra={1}
          intensity={26}
          color="#ffffff"
          distance={22}
        />

        {/* Self-contained studio reflections — no external HDR fetch */}
        <Environment resolution={isMobile ? 64 : 160} frames={1}>
          <Lightformer
            form="rect"
            intensity={3.4}
            position={[0, 4, 3]}
            rotation={[-Math.PI / 2.2, 0, 0]}
            scale={[12, 6, 1]}
            color="#ffffff"
          />
          <Lightformer
            form="rect"
            intensity={1.6}
            position={[-5, 1, 2]}
            rotation={[0, Math.PI / 2.4, 0]}
            scale={[8, 6, 1]}
            color="#ff8a00"
          />
          <Lightformer
            form="rect"
            intensity={1.1}
            position={[5, 0, -2]}
            rotation={[0, -Math.PI / 2.4, 0]}
            scale={[8, 6, 1]}
            color="#dfe6ef"
          />
          <Lightformer
            form="circle"
            intensity={2.2}
            position={[0, -3, 2]}
            rotation={[Math.PI / 2, 0, 0]}
            scale={6}
            color="#ffffff"
          />
        </Environment>

        <group position={isMobile ? [0, 0, 0] : [-0.35, 0, 0]}>
          <CinemaCamera
            pointer={pointer}
            scroll={scroll}
            reducedMotion={reduced}
            quality={isMobile ? "low" : "high"}
          />
        </group>

        <AdaptiveDpr pixelated={false} />
        <Preload all />
      </Canvas>
      </div>
    </div>
  );
}

/** Exported wrapper used by the hero — never lets a GL failure break the page. */
export function CameraStage() {
  return (
    <SceneBoundary>
      <CameraScene />
    </SceneBoundary>
  );
}

export default CameraScene;
