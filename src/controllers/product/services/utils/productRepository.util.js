import { AppDataSource } from "../../../../lib/db.js";

export function getProductRepository() {
  const productRepository = AppDataSource.getRepository("Product");

  return productRepository;
}
