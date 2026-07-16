import { getProductRepository } from "./utils/productRepository.util.js";

export async function getProductsService(req, res) {
  const productRepository = getProductRepository();
  // its just like laravel model Product. Product::all(); 

  // console.log('====================================');
  // console.log('zabeer');
  // console.log('====================================');
  const products = await productRepository.find({
    order: {
      id: "ASC",
    },
  });

  return res.status(200).json({
    success: true,
    data: products,
  });
}
