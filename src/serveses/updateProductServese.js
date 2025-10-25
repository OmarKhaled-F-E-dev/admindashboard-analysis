import UpdateProductReqSchema from "@/requestsSchema/updateProductReq";
import UpdateProductResSchema from "@/responseSchema/updateProductRes";
import fetchWithValidation from "./genericFetchSeveses";

export default async function UpdateproductServes(body) {
  const bodyReqSchema = UpdateProductReqSchema();
  const bodyResSchema = UpdateProductResSchema();

  const apiUrl = `${process.env.NEXT_PUBLIC_API_KEY}/products/update_product`;

  const updateProductResponse = await fetchWithValidation({
    url: apiUrl,
    method: "PUT",
    requestSchema: bodyReqSchema,
    responseSchema: bodyResSchema,
    body: body,
  });

  return updateProductResponse;
}
