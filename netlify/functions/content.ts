import { getUser } from "@netlify/identity";
import type { Config } from "@netlify/functions";

import {
  getItems,
  saveItems,
  type ContentType,
  type WebsiteItem,
} from "../lib/content-store";

const allowedTypes: ContentType[] = [
  "destinations",
  "packages",
  "hotels",
  "guides",
  "transports",
];

function isAllowedType(value: string): value is ContentType {
  return allowedTypes.includes(value as ContentType);
}

async function requireAdmin() {
  const user = await getUser();

  if (!user) {
    return {
      user: null,
      error: Response.json(
        { error: "You must be logged in." },
        { status: 401 }
      ),
    };
  }

  if (!user.roles.includes("admin")) {
    return {
      user,
      error: Response.json(
        { error: "Admin access required." },
        { status: 403 }
      ),
    };
  }

  return {
    user,
    error: null,
  };
}

export default async function handler(req: Request) {
  try {
    const url = new URL(req.url);

    const type = url.searchParams.get("type");

    if (!type || !isAllowedType(type)) {
      return Response.json(
        {
          error: "Invalid content type.",
        },
        {
          status: 400,
        }
      );
    }

    /* =========================
       READ
       Public visitors can read
    ========================= */

    if (req.method === "GET") {
      const items = await getItems(type);

      return Response.json(items);
    }

    /* =========================
       WRITE SECURITY
       Only admin can continue
    ========================= */

    const auth = await requireAdmin();

    if (auth.error) {
      return auth.error;
    }

    /* =========================
       ADD
    ========================= */

    if (req.method === "POST") {
      const body = await req.json();

      const items = await getItems(type);

      const nextId =
        items.length > 0
          ? Math.max(
              ...items.map((item) =>
                Number(item.id)
              )
            ) + 1
          : 1;

      const newItem: WebsiteItem = {
        ...body,
        id: nextId,
      };

      const updatedItems = [
        ...items,
        newItem,
      ];

      await saveItems(
        type,
        updatedItems
      );

      return Response.json(
        newItem,
        {
          status: 201,
        }
      );
    }

    /* =========================
       EDIT
    ========================= */

    if (req.method === "PUT") {
      const body = await req.json();

      if (!body.id) {
        return Response.json(
          {
            error: "ID is required.",
          },
          {
            status: 400,
          }
        );
      }

      const items =
        await getItems(type);

      const exists =
        items.some(
          (item) =>
            Number(item.id) ===
            Number(body.id)
        );

      if (!exists) {
        return Response.json(
          {
            error:
              "Item not found.",
          },
          {
            status: 404,
          }
        );
      }

      const updatedItems =
        items.map((item) =>
          Number(item.id) ===
          Number(body.id)
            ? {
                ...item,
                ...body,
                id: item.id,
              }
            : item
        );

      await saveItems(
        type,
        updatedItems
      );

      const updatedItem =
        updatedItems.find(
          (item) =>
            Number(item.id) ===
            Number(body.id)
        );

      return Response.json(
        updatedItem
      );
    }

    /* =========================
       DELETE
    ========================= */

    if (req.method === "DELETE") {
      const id =
        url.searchParams.get("id");

      if (!id) {
        return Response.json(
          {
            error: "ID is required.",
          },
          {
            status: 400,
          }
        );
      }

      const items =
        await getItems(type);

      const exists =
        items.some(
          (item) =>
            Number(item.id) ===
            Number(id)
        );

      if (!exists) {
        return Response.json(
          {
            error:
              "Item not found.",
          },
          {
            status: 404,
          }
        );
      }

      const updatedItems =
        items.filter(
          (item) =>
            Number(item.id) !==
            Number(id)
        );

      await saveItems(
        type,
        updatedItems
      );

      return Response.json({
        success: true,
        id: Number(id),
      });
    }

    return Response.json(
      {
        error:
          "Method not allowed.",
      },
      {
        status: 405,
      }
    );
  } catch (error) {
    console.error(
      "Content API error:",
      error
    );

    return Response.json(
      {
        error:
          "Internal server error.",
      },
      {
        status: 500,
      }
    );
  }
}

export const config: Config = {
  path: "/api/content",
};