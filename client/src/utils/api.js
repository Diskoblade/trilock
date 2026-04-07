const BASE_URL = "/api";

async function request(endpoint, options = {}) {
  const config = {
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    ...options,
  };

  // Don't set Content-Type for FormData (browser sets it with boundary)
  if (options.body instanceof FormData) {
    delete config.headers["Content-Type"];
  }

  const response = await fetch(`${BASE_URL}${endpoint}`, config);

  // Read as text first so we can handle non-JSON responses gracefully
  const rawText = await response.text();
  let data = null;
  if (rawText) {
    try {
      data = JSON.parse(rawText);
    } catch {
      // Server returned non-JSON (e.g. HTML error page). Surface a clean error.
      if (!response.ok) {
        throw new Error(
          `Server error (${response.status}): ${response.statusText || "Unexpected response"}`
        );
      }
      throw new Error("Server returned an unexpected response");
    }
  }

  if (!response.ok) {
    throw new Error((data && data.error) || "Something went wrong");
  }

  return data;
}

export const authApi = {
  signup: (body) =>
    request("/auth/signup", { method: "POST", body: JSON.stringify(body) }),
  login: (body) =>
    request("/auth/login", { method: "POST", body: JSON.stringify(body) }),
  logout: () => request("/auth/logout", { method: "POST" }),
  getMe: () => request("/auth/me"),
};

export const userApi = {
  getUsers: () => request("/users"),
  searchUsers: (query) => request(`/users/search?query=${encodeURIComponent(query)}`),
};

export const messageApi = {
  getConversations: () => request("/messages/conversations"),
  getOrCreateConversation: (receiverId) =>
    request("/messages/conversations", {
      method: "POST",
      body: JSON.stringify({ receiverId }),
    }),
  getMessages: (conversationId) => request(`/messages/${conversationId}`),
  sendMessage: (body) =>
    request("/messages", { method: "POST", body: JSON.stringify(body) }),
};

export const secureApi = {
  encrypt: (message, passphrase) =>
    request("/secure/encrypt", {
      method: "POST",
      body: JSON.stringify({ message, passphrase }),
    }),
  decrypt: (content, passphrase) =>
    request("/secure/decrypt", {
      method: "POST",
      body: JSON.stringify({ content, passphrase }),
    }),
  obfuscate: (message, passphrase) =>
    request("/secure/obfuscate", {
      method: "POST",
      body: JSON.stringify({ message, passphrase }),
    }),
  deobfuscate: (content, passphrase) =>
    request("/secure/deobfuscate", {
      method: "POST",
      body: JSON.stringify({ content, passphrase }),
    }),
  embed: (message, passphrase, carrierImage) => {
    const formData = new FormData();
    formData.append("message", message);
    formData.append("passphrase", passphrase);
    formData.append("carrierImage", carrierImage);
    return request("/secure/embed", { method: "POST", body: formData });
  },
  extract: (passphrase, stegoImage) => {
    const formData = new FormData();
    formData.append("passphrase", passphrase);
    formData.append("stegoImage", stegoImage);
    return request("/secure/extract", { method: "POST", body: formData });
  },
};
