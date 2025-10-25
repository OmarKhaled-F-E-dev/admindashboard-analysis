import z from "zod";

export default function GetAllProductsReqSchema() {
  const bodyReqSchema = z.object({
    products_number_in_page: z.number().min(2),
    last_seen_id: z.string().optional(),
  });

  return bodyReqSchema;
}