import z from "zod";

export default function addProductResSchema() {
  const bodyResSchema = z.object({
    product_id: z.string(),
    product_name: z.string(),
    product_description: z.string(),
    product_price: z.number().positive(0, "Must be positive"),
    product_category_name: z.string(),
    product_stock_quantity: z.number().int(),
  });

  // console.log(bodyResSchema.product_id);
  return bodyResSchema;
}
