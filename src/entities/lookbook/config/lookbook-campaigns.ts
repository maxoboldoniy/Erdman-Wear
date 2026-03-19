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
        image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=80",
        title: "Street Frame",
        caption: "Low rise denim with stacked break."
      },
      {
        id: "s2",
        image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1200&q=80",
        title: "Dusk Walk",
        caption: "Washed blue and oversized hoodie layering."
      },
      {
        id: "s3",
        image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80",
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
        image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=80",
        title: "Sharp Fade",
        caption: "Black wash flared denim in motion."
      },
      {
        id: "s5",
        image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80",
        title: "Tunnel Light",
        caption: "Cropped outerwear over wide base layers."
      }
    ]
  }
];