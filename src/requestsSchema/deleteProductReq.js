import z from "zod";

export default function DeleteProductReqSchema() {
  const bodyReqSchema = z.object({
    product_id_to_delete: z.string(),
  });
  return bodyReqSchema;
}
