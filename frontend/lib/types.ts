export type Route = {
  id: number;
  routeCode: string;
  name: string;
  origin: string;
  destination: string;
};

export type BusStatus = "ACTIVE" | "MAINTENANCE";

export type Bus = {
  id: number;
  busNumber: string;
  registrationNumber: string;
  model: string;
  capacity: number;
  status: BusStatus;
  route: Route | null;
};

export type Passenger = {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string | null;
  bus: Bus | null;
};

// Request bodies. These mirror the *Request records in the backend.
export type BusInput = Omit<Bus, "id" | "route"> & { routeId: number | null };
export type RouteInput = Omit<Route, "id">;
export type PassengerInput = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  busId: number | null;
};
