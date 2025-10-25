import z from "zod";

export default function ProductSchema() {
  const productSchema = z.object({
    product_name: z.string("Invalid input"),
    product_description: z
      .string("Invalid input")
      .min(5, { error: "Must contain 5 letters atleast" }),
    product_price: z
      .number()
      .min(0, { message: "Number must not be negative" }),
    product_category_name: z.string("Invalid input"),
    product_stock_quantity: z
      .number()
      .min(1, { message: "Number must not be negative" }),
    product_image_path: z.string("Invalid input"),
  });

  return productSchema;
}
