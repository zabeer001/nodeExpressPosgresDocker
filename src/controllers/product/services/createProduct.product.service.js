import { getProductRepository } from "./utils/productRepository.util.js";

export async function createProductService(req, res) {
  const { name, price } = req.body;

  if (!name || price === undefined) {
    const error = new Error("name and price are required");
    error.statusCode = 400;
    throw error;
  }

  const productRepository = getProductRepository();
  const product = productRepository.create({ name, price });
  const savedProduct = await productRepository.save(product);

  return res.status(201).json({
    success: true,
    product: savedProduct,
  });
}
