import z from "zod";
import ProductSchema from "@/serveses/productSchema";

export default function GetAllProductsResSchema() {
  const productSchema = ProductSchema();

  const bodyResSchema = z.object({
    products: z.array(productSchema),
    total_pages: z.number(),
    last_seen_id: z.string().optional(),
    current_page: z.number(),
  });
  return bodyResSchema;
}
