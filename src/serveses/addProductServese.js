import AddProductSchema from "@/requestsSchema/addProductReq";
import fetchWithValidation from "./genericFetchSeveses";
import addProductResSchema from "@/responseSchema/addProductRes";

export default async function AddproductServes(body) {
  const bodyReqSchema = AddProductSchema();
  const bodyResSchema = addProductResSchema();

  const apiUrl = `${process.env.NEXT_PUBLIC_API_KEY}/products/add_product`;

  const addProductResponse = await fetchWithValidation({
    url: apiUrl,
    method: "POST",
    requestSchema: bodyReqSchema,
    responseSchema: bodyResSchema,
    body: body,
  });

  return addProductResponse;
}
