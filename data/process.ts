import { processMedia } from "@/lib/frames";

export type ProcessStep = {
  index: string;
  title: string;
  description: string;
  detail: string[];
  image: string;
  imageAlt: string;
  video: string;
};

export const processSteps: ProcessStep[] = [
  {
    index: "01",
    title: "Share Your Idea",
    description:
      "Tell us what you need and what it is for. A call or a message is enough to start.",
    detail: [
      "We ask about the outcome before the equipment: where the content runs, who it is for, and what it has to achieve.",
      "You leave this stage with a clear scope and a realistic budget range.",
    ],
    image: processMedia[0].poster,
    imageAlt: processMedia[0].alt,
    video: processMedia[0].video,
  },
  {
    index: "02",
    title: "Plan Your Production",
    description:
      "Concept, shot list, locations, schedule and crew — agreed before the shoot day.",
    detail: [
      "We build the shot list and the look reference together, then lock the schedule, the location and the crew size.",
      "Nothing is improvised on the day except the moments worth improvising.",
    ],
    image: processMedia[1].poster,
    imageAlt: processMedia[1].alt,
    video: processMedia[1].video,
  },
  {
    index: "03",
    title: "Lights, Camera, Action",
    description:
      "The shoot itself: our setup, our crew, your story — executed to the plan.",
    detail: [
      "We arrive early, light deliberately and work the shot list while staying alert to the moments that were not on it.",
      "You see frames as we go, so there are no surprises afterwards.",
    ],
    image: processMedia[2].poster,
    imageAlt: processMedia[2].alt,
    video: processMedia[2].video,
  },
  {
    index: "04",
    title: "Final Editing & Delivery",
    description:
      "Edit, colour, sound and delivery in the formats you actually need.",
    detail: [
      "Post happens in-house: selects, edit, colour grade, sound, and a review round with you.",
      "Final files are delivered in every aspect ratio and resolution your platforms require.",
    ],
    image: processMedia[3].poster,
    imageAlt: processMedia[3].alt,
    video: processMedia[3].video,
  },
];
