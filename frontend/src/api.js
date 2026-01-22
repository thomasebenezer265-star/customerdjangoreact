const API_BASE_URL = "http://127.0.0.1:8000/api/";

const apiRequest = async (url, options = {}) => {
  const token = localStorage.getItem("token");

  const headers = {
    "Content-Type": "application/json",
    ...options.headers,
  };

  // PUBLIC endpoints ONLY
const isPublic =
    url === "login/" ||
    url === "admin-login/" ||
    url === "register/" ||
    url === "products/";



  if (token && !isPublic) {
    if (token.startsWith("CUSTOMER-")) {
      headers.Authorization = token;
    } else {
      headers.Authorization = `Token ${token}`;
    }
  }

  const response = await fetch(`${API_BASE_URL}${url}`, {
    ...options,
    headers,
  });

// Handle empty response (DELETE = 204)
if (response.status === 204) {
  return { data: null };
}

return { data: await response.json() };


  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw { response: { status: response.status, data: errorData } };
  }

  return { data: await response.json() };
};

export default {
  get: (url) => apiRequest(url),
  post: (url, data) =>
    apiRequest(url, { method: "POST", body: JSON.stringify(data) }),
  put: (url, data) =>
    apiRequest(url, { method: "PUT", body: JSON.stringify(data) }),
  delete: (url) => apiRequest(url, { method: "DELETE" }),
};
