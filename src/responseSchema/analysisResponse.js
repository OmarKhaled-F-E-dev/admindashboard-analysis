import z from "zod";
import ProductSchema from "@/serveses/productSchema";

export default function analysisResSchema() {
  const productSchema = ProductSchema();

  const bodyResSchema = z.object({
    numOfProductsInTheStock: z.number(),
    numOfSaledProducts: z.number(),
    totalPriceOfAllProductsInTheStock: z.number(),
    totalPriceOfSaledProducts: z.number(),
    theMostSaledProduct: productSchema.nullable(),
  });

  // console.log(bodyResSchema);
  return bodyResSchema;
}

//   numOfProductsInTheStock: int;
//   numOfSaledProducts: int;
//   totalPriceOfAllProductsInTheStock: int;
//   totalPriceOfSaledProducts: int;
//   theMostSaledProduct: Product;
