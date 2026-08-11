import { getStore } from "@netlify/blobs";

export type ContentType =
  | "destinations"
  | "packages"
  | "hotels"
  | "guides"
  | "transports";

export type WebsiteItem = {
  id: number;
  [key: string]: string | number;
};

function getContentStore(type: ContentType) {
  return getStore(`nepal-tourism-${type}`);
}

export async function getItems(type: ContentType) {
  const store = getContentStore(type);

  const data = await store.get("items", {
    type: "json",
  });

  return Array.isArray(data) ? data : [];
}

export async function saveItems(
  type: ContentType,
  items: WebsiteItem[]
) {
  const store = getContentStore(type);

  await store.setJSON("items", items);

  return items;
}