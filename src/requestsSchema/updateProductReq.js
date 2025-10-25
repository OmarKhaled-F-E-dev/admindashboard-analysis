import ProductSchema from "@/serveses/productSchema";

import z from "zod";

export default function UpdateProductReqSchema() {
  const productSchema = ProductSchema();

  const bodyReqSchema = z.object({
    product_id: z.string(),
    new_product: productSchema,
  });
  return bodyReqSchema;
}
