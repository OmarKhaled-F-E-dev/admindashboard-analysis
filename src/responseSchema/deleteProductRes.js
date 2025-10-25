import z from "zod";

export default function DeleteProductResSchema() {
  const bodyResSchema = z.object({
    is_delete_success: z.boolean(),
  });
  return bodyResSchema;
}
