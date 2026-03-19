import { collections } from "@/entities/collection/config/collections";
import type { Collection } from "@/entities/collection/model/types";

export const collectionApi = {
  async getAll(): Promise<Collection[]> {
    return collections;
  }
};