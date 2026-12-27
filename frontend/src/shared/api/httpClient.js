export async function httpRequest(
  path,
  { headers: requestHeaders = {}, token, body, ...requestOptions } = {},
) {
  const headers = new Headers(requestHeaders);

  if (
    body !== undefined &&
    !(body instanceof FormData) &&
    !headers.has("Content-Type")
  ) {
    headers.set("Content-Type", "application/json");
  }

  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  const response = await fetch(`/api${path}`, {
    ...requestOptions,
    body,
    credentials: "include",
    headers,
  });

  const contentType = response.headers.get("content-type") ?? "";
  const data =
    response.status === 204
      ? null
      : contentType.includes("application/json")
        ? await response.json()
        : await response.text();

  if (!response.ok) {
    const message =
      typeof data === "object" && data !== null
        ? data.error || data.message
        : null;
    const error = new Error(message || "API request failed");
    error.status = response.status;
    error.data = data;
    throw error;
  }

  return data;
}
