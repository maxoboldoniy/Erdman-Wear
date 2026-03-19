import { lookbookCampaigns } from "@/entities/lookbook/config/lookbook-campaigns";
import type { LookbookCampaign } from "@/entities/lookbook/model/types";
import { wait } from "@/shared/api/http";

export const lookbookApi = {
  async getAll(): Promise<LookbookCampaign[]> {
    await wait(150);
    return lookbookCampaigns;
  }
};