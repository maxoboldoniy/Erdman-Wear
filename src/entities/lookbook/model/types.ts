export type LookbookShot = {
  id: string;
  image: string;
  title: string;
  caption: string;
};

export type LookbookCampaign = {
  id: string;
  season: string;
  title: string;
  mood: string;
  shots: LookbookShot[];
};