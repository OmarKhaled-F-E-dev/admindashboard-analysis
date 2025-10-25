import analysisResSchema from "@/responseSchema/analysisResponse";
import fetchWithValidation from "./genericFetchSeveses";

export default async function analysisServese() {
  const bodyResSchema = analysisResSchema();

  const apiUrl = `${process.env.NEXT_PUBLIC_API_KEY}/products/basic_analysis`;

  const analysisServeseResponse = await fetchWithValidation({
    url: apiUrl,
    method: "GET",
    // requestSchema: null,
    responseSchema: bodyResSchema,
    // body: body,
  });

  return analysisServeseResponse;
}
