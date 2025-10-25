import GetAllProductsResSchema from "@/responseSchema/allProductRes";
import fetchWithValidation from "./genericFetchSeveses";

export default async function getAllProductsServese({
  products_number_in_page = 50,
  last_seen_id = null,
} = {}) {
  try {
    // Build URL with query parameters
    const url = new URL(
      `${process.env.NEXT_PUBLIC_API_KEY}/products/all_products`
    );

    console.log(url);

    // Convert to number to ensure proper format
    const productsPerPage = parseInt(products_number_in_page, 10);
    // Use the correct parameter name expected by the API
    url.searchParams.append("limit", productsPerPage);

    if (last_seen_id) {
      url.searchParams.append("cursor", last_seen_id);
    }

    // Skip schema validation temporarily to debug the API response
    const getAllProductsResponse = await fetchWithValidation({
      url: url.toString(),
      method: "GET",
      requestSchema: null,
      responseSchema: null, // Disable validation to see raw response
    });

    return getAllProductsResponse;
  } catch (error) {
    console.error("Error in getAllProductsServese:", error);
    return { products: [], error: error.message };
  }
}
