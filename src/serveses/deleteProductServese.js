import DeleteProductReqSchema from "@/requestsSchema/deleteProductReq";
import DeleteProductResSchema from "@/responseSchema/deleteProductRes";
import fetchWithValidation from "./genericFetchSeveses";

export default async function deleteProductServese(body) {
  const bodyReqSchema = DeleteProductReqSchema();
  const bodyResSchema = DeleteProductResSchema();

  const apiUrl = `${process.env.NEXT_PUBLIC_API_KEY}/products/delete_product`;

  // Transform product_id to product_id_to_delete to match backend schema
  const requestBody = {
    product_id_to_delete: body.product_id
  };

  const deleteProductResponse = await fetchWithValidation({
    url: apiUrl,
    method: "DELETE",
    requestSchema: bodyReqSchema,
    responseSchema: bodyResSchema,
    body: requestBody,
  });

  return deleteProductResponse;
}
