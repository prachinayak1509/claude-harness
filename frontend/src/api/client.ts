export type ApiError = { code: string; message: string };

export type ApiEnvelope<T> = { data: T | null; error: ApiError | null };

export type MenuItem = {
  id: number;
  name: string;
  description: string | null;
  price: number;
  image_url: string | null;
  is_available: boolean;
};

export type MenuCategory = {
  id: number;
  name: string;
  items: MenuItem[];
};

export type CafeHours = { day: string; open: string; close: string };

export type CafeInfo = {
  name: string;
  tagline: string;
  about: string;
  address: string;
  hours: CafeHours[];
  phone: string;
  email: string;
  socials: Record<string, string>;
};

async function fetchJson<T>(path: string): Promise<T> {
  const res = await fetch(path);
  const body: ApiEnvelope<T> = await res.json();
  if (!res.ok || body.error) {
    throw new Error(body.error?.message ?? `Request to ${path} failed`);
  }
  if (body.data === null) {
    throw new Error(`Request to ${path} returned no data`);
  }
  return body.data;
}

export function getMenu(): Promise<{ categories: MenuCategory[] }> {
  return fetchJson("/api/menu");
}

export function getCafeInfo(): Promise<CafeInfo> {
  return fetchJson("/api/cafe-info");
}
