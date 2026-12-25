import type { Bus, BusInput, Passenger, PassengerInput, Route, RouteInput } from "./types";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

/** The only place in the app that calls fetch. */
async function request<T>(path: string, init?: RequestInit): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      ...init,
      headers: { "Content-Type": "application/json" },
    });
  } catch {
    throw new Error("Cannot reach the server. Is the backend running?");
  }
  if (!response.ok) {
    const body = await response.json().catch(() => null);
    throw new Error(body?.detail ?? `Request failed (${response.status})`);
  }
  // 204 No Content (delete) has no body to parse.
  return response.status === 204 ? (undefined as T) : response.json();
}

/** Builds the list / create / update / delete calls for one resource. */
function resource<Item, Input>(path: string) {
  return {
    list: () => request<Item[]>(path),
    create: (input: Input) => request<Item>(path, { method: "POST", body: JSON.stringify(input) }),
    update: (id: number, input: Input) =>
      request<Item>(`${path}/${id}`, { method: "PUT", body: JSON.stringify(input) }),
    remove: (id: number) => request<void>(`${path}/${id}`, { method: "DELETE" }),
  };
}

export const busApi = resource<Bus, BusInput>("/buses");
export const routeApi = resource<Route, RouteInput>("/routes");
export const passengerApi = resource<Passenger, PassengerInput>("/passengers");

export function errorMessage(error: unknown) {
  return error instanceof Error ? error.message : "Something went wrong";
}
