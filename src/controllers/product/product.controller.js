import { createProductService } from "./services/createProduct.product.service.js";
import { getProductsService } from "./services/getProducts.product.service.js";

function sendServiceError(res, error) {
  res.status(error.statusCode || 500).json({
    success: false,
    message: error.message || "Internal Server Error",
  });
}

export async function getProducts(req, res) {
  try {
    return await getProductsService(req, res);
  } catch (error) {
    return sendServiceError(res, error);
  }
}

export async function createProduct(req, res) {
  try {
    return await createProductService(req, res);
  } catch (error) {
    return sendServiceError(res, error);
  }
}
