import { categories } from "@/entities/category/config/categories";
import type { Category } from "@/entities/category/model/types";
import { wait } from "@/shared/api/http";

export const categoryApi = {
  async getAll(): Promise<Category[]> {
    await wait(120);
    return categories;
  }
};