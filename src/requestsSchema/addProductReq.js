import z from "zod";

export default function AddProductSchema() {
  const bodyReqSchema = z.object({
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
    product_image_path: z.string("Invalid input").transform((val) => {
      if (!val) return "";
      // Handle both forward and back slashes
      const fileName = val.split(/[/\\]/).pop();
      return fileName || "";
    }),
  });
  return bodyReqSchema;
}

// product_name : str
// product_description : str
// product_price : float
// product_category_name : str
// product_stock_quantity : int
// product_image_path : str
