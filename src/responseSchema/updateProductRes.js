import ProductSchema from "@/serveses/productSchema";

import z from "zod";

export default function UpdateProductResSchema() {
  const productSchema = ProductSchema();

  const bodyResSchema = z.object({
    updated_product: productSchema,
    did_upsert: z.boolean(),
  });

  return bodyResSchema;
}
