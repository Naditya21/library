import { API_URL } from "./config";

export function getToken() {
  return localStorage.getItem("token");
}

export async function fetchMe() {
  const token = getToken();
  if (!token) return null;

  const res = await fetch(`${API_URL}/me`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!res.ok) {
    localStorage.removeItem("token");
    return null;
  }

  return await res.json();
}
