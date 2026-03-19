import type { LookbookCampaign } from "@/entities/lookbook/model/types";

export const lookbookCampaigns: LookbookCampaign[] = [
  {
    id: "lk-ss26",
    season: "SS26",
    title: "The Width Edit",
    mood: "Concrete light, oversized denim, post-midnight movement.",
    shots: [
      {
        id: "s1",
        image: "/models/1/model-09-under-bridge.png",
        title: "Street Frame",
        caption: "Low rise denim with stacked break."
      },
      {
        id: "s2",
        image: "/models/1/model-05-night-street.png",
        title: "Dusk Walk",
        caption: "Washed blue and oversized hoodie layering."
      },
      {
        id: "s3",
        image: "/models/1/model-11-shirt.png",
        title: "Raw Noise",
        caption: "Loose fit with cut edge detailing."
      }
    ]
  },
  {
    id: "lk-nightline",
    season: "Nightline",
    title: "After Hours Archive",
    mood: "Dark surfaces, chrome highlights, pure silhouette.",
    shots: [
      {
        id: "s4",
        image: "/models/1/model-10-with-car.png",
        title: "Sharp Fade",
        caption: "Black wash flared denim in motion."
      },
      {
        id: "s5",
        image: "/models/1/model-03-bus.png",
        title: "Tunnel Light",
        caption: "Cropped outerwear over wide base layers."
      }
    ]
  }
];
