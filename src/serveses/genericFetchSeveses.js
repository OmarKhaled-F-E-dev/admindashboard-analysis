// A generic fetch helper that validates both request and response
export default async function fetchWithValidation({
  url,
  method = "GET",
  requestSchema = null,
  responseSchema = null,
  body = null,
  headers = {},
}) {
  try {
    // Validate request data if a schema is provided
    if (requestSchema && body) {
      const parsed = requestSchema.safeParse(body);
      if (!parsed.success) {
        throw new Error(
          "Invalid request body: " + JSON.stringify(parsed.error.format())
        );
      }
      body = parsed.data;
    }

    console.log(url);
    // Perform fetch
    const res = await fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json",
        ...headers,
      },
      body: body ? JSON.stringify(body) : undefined,
    });

    if (!res.ok) {
      throw new Error(`HTTP error: ${res.status}`);
    }

    const json = await res.json();

    // Validate response data if a schema is provided
    if (responseSchema) {
      const parsed = responseSchema.safeParse(json);
      if (!parsed.success) {
        throw new Error(
          "Invalid response format: " + JSON.stringify(parsed.error.format())
        );
      }
      return parsed.data;
    }

    return json;
  } catch (err) {
    console.error("Fetch failed:", err);
    throw err;
  }
}
