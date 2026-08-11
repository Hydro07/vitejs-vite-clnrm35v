import { useEffect, useState } from "react";
import { Link } from "react-router";

type ContentType =
  | "destinations"
  | "packages"
  | "hotels"
  | "guides"
  | "transports";

type Item = {
  id: number;
  name: string;

  description?: string;
  image?: string;

  location?: string;
  duration?: string;
  price?: string;
  tag?: string;

  rating?: string;
  icon?: string;

  role?: string;
  experience?: string;
};

function ContentHelper() {
  const [contentType, setContentType] =
    useState<ContentType>("destinations");

  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(false);

  const [editingId, setEditingId] =
    useState<number | null>(null);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");

  const [location, setLocation] = useState("");
  const [duration, setDuration] = useState("");
  const [price, setPrice] = useState("");
  const [tag, setTag] = useState("");

  const [rating, setRating] = useState("");
  const [icon, setIcon] = useState("");

  const [role, setRole] = useState("");
  const [experience, setExperience] = useState("");

  useEffect(() => {
    loadItems();
  }, [contentType]);

  const loadItems = async () => {
    setLoading(true);

    try {
      const response = await fetch(
        `/api/content?type=${contentType}`
      );

      if (!response.ok) {
        throw new Error(
          "Could not load content."
        );
      }

      const data = await response.json();

      setItems(data);
    } catch (error) {
      console.error(error);

      alert(
        "Could not load content from the server."
      );
    } finally {
      setLoading(false);
    }
  };

  const clearForm = () => {
    setEditingId(null);

    setName("");
    setDescription("");
    setImage("");

    setLocation("");
    setDuration("");
    setPrice("");
    setTag("");

    setRating("");
    setIcon("");

    setRole("");
    setExperience("");
  };

  const buildItem = () => {
    if (contentType === "destinations") {
      return {
        name,
        description,
        image,
      };
    }

    if (contentType === "packages") {
      return {
        name,
        location,
        duration,
        price,
        tag,
        description,
        image,
      };
    }

    if (contentType === "hotels") {
      return {
        name,
        location,
        rating,
        price,
        icon,
      };
    }

    if (contentType === "guides") {
      return {
        name,
        role,
        rating,
        experience,
        icon,
      };
    }

    return {
      name,
      description,
      price,
      icon,
    };
  };

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    try {
      const item = buildItem();

      const isEditing =
        editingId !== null;

      const response = await fetch(
        `/api/content?type=${contentType}`,
        {
          method: isEditing
            ? "PUT"
            : "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify(
            isEditing
              ? {
                  ...item,
                  id: editingId,
                }
              : item
          ),
        }
      );

      const result =
        await response.json();

      if (!response.ok) {
        throw new Error(
          result.error ||
            "Could not save content."
        );
      }

      alert(
        isEditing
          ? "Content updated successfully."
          : "Content added successfully."
      );

      clearForm();

      await loadItems();
    } catch (error) {
      console.error(error);

      alert(
        error instanceof Error
          ? error.message
          : "Could not save content."
      );
    }
  };

  const handleEdit = (item: Item) => {
    setEditingId(item.id);

    setName(item.name || "");
    setDescription(
      item.description || ""
    );
    setImage(item.image || "");

    setLocation(
      item.location || ""
    );
    setDuration(
      item.duration || ""
    );
    setPrice(item.price || "");
    setTag(item.tag || "");

    setRating(item.rating || "");
    setIcon(item.icon || "");

    setRole(item.role || "");
    setExperience(
      item.experience || ""
    );

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleDelete = async (
    id: number
  ) => {
    const confirmed =
      window.confirm(
        "Are you sure you want to delete this item?"
      );

    if (!confirmed) return;

    try {
      const response = await fetch(
        `/api/content?type=${contentType}&id=${id}`,
        {
          method: "DELETE",
        }
      );

      const result =
        await response.json();

      if (!response.ok) {
        throw new Error(
          result.error ||
            "Could not delete item."
        );
      }

      alert(
        "Item deleted successfully."
      );

      if (editingId === id) {
        clearForm();
      }

      await loadItems();
    } catch (error) {
      console.error(error);

      alert(
        error instanceof Error
          ? error.message
          : "Could not delete item."
      );
    }
  };

  const changeType = (
    value: ContentType
  ) => {
    setContentType(value);
    clearForm();
  };

  return (
     <div className="adminPage">
      <div className="adminHeader">
        <div>
          <span className="adminSmallTitle">
            CONTENT MANAGER
          </span>

          <h1>
            Manage Website Content
          </h1>

          <p>
            Add, edit or delete website
            content.
          </p>
        </div>

        <Link
          to="/admin/dashboard"
          className="adminHomeBtn"
        >
          ← Dashboard
        </Link>
      </div>

      <div className="contentHelperLayout">
        {/* FORM */}

        <div className="adminFormBox">
          <h2>
            {editingId !== null
              ? "Edit Item"
              : "Add New Item"}
          </h2>

          <label className="contentTypeLabel">
            Content Type
          </label>

          <select
            className="contentTypeSelect"
            value={contentType}
            onChange={(event) =>
              changeType(
                event.target
                  .value as ContentType
              )
            }
          >
            <option value="destinations">
              📍 Destination
            </option>

            <option value="packages">
              🎒 Package
            </option>

            <option value="hotels">
              🏨 Hotel
            </option>

            <option value="guides">
              🧭 Guide
            </option>

            <option value="transports">
              🚐 Transport
            </option>
          </select>

          <form
            className="adminDestinationForm"
            onSubmit={handleSubmit}
          >
            <label>Name</label>

            <input
              type="text"
              value={name}
              onChange={(event) =>
                setName(
                  event.target.value
                )
              }
              required
            />

            {contentType ===
              "destinations" && (
              <>
                <label>
                  Description
                </label>

                <textarea
                  rows={4}
                  value={description}
                  onChange={(event) =>
                    setDescription(
                      event.target.value
                    )
                  }
                  required
                />

                <label>
                  Image URL
                </label>

                <input
                  type="url"
                  value={image}
                  onChange={(event) =>
                    setImage(
                      event.target.value
                    )
                  }
                  required
                />
              </>
            )}

            {contentType ===
              "packages" && (
              <>
                <label>
                  Location
                </label>

                <input
                  type="text"
                  value={location}
                  onChange={(event) =>
                    setLocation(
                      event.target.value
                    )
                  }
                  required
                />

                <label>
                  Duration
                </label>

                <input
                  type="text"
                  value={duration}
                  onChange={(event) =>
                    setDuration(
                      event.target.value
                    )
                  }
                  required
                />

                <label>Price</label>

                <input
                  type="text"
                  value={price}
                  onChange={(event) =>
                    setPrice(
                      event.target.value
                    )
                  }
                  required
                />

                <label>
                  Category / Tag
                </label>

                <input
                  type="text"
                  value={tag}
                  onChange={(event) =>
                    setTag(
                      event.target.value
                    )
                  }
                  required
                />

                <label>
                  Description
                </label>

                <textarea
                  rows={4}
                  value={description}
                  onChange={(event) =>
                    setDescription(
                      event.target.value
                    )
                  }
                  required
                />

                <label>
                  Image URL
                </label>

                <input
                  type="url"
                  value={image}
                  onChange={(event) =>
                    setImage(
                      event.target.value
                    )
                  }
                  required
                />
              </>
            )}

            {contentType ===
              "hotels" && (
              <>
                <label>
                  Location
                </label>

                <input
                  type="text"
                  value={location}
                  onChange={(event) =>
                    setLocation(
                      event.target.value
                    )
                  }
                  required
                />

                <label>
                  Rating
                </label>

                <input
                  type="text"
                  value={rating}
                  onChange={(event) =>
                    setRating(
                      event.target.value
                    )
                  }
                  required
                />

                <label>Price</label>

                <input
                  type="text"
                  value={price}
                  onChange={(event) =>
                    setPrice(
                      event.target.value
                    )
                  }
                  required
                />

                <label>Icon</label>

                <input
                  type="text"
                  value={icon}
                  onChange={(event) =>
                    setIcon(
                      event.target.value
                    )
                  }
                  required
                />
              </>
            )}

            {contentType ===
              "guides" && (
              <>
                <label>Role</label>

                <input
                  type="text"
                  value={role}
                  onChange={(event) =>
                    setRole(
                      event.target.value
                    )
                  }
                  required
                />

                <label>
                  Rating
                </label>

                <input
                  type="text"
                  value={rating}
                  onChange={(event) =>
                    setRating(
                      event.target.value
                    )
                  }
                  required
                />

                <label>
                  Experience
                </label>

                <input
                  type="text"
                  value={experience}
                  onChange={(event) =>
                    setExperience(
                      event.target.value
                    )
                  }
                  required
                />

                <label>Icon</label>

                <input
                  type="text"
                  value={icon}
                  onChange={(event) =>
                    setIcon(
                      event.target.value
                    )
                  }
                  required
                />
              </>
            )}

            {contentType ===
              "transports" && (
              <>
                <label>
                  Description
                </label>

                <textarea
                  rows={4}
                  value={description}
                  onChange={(event) =>
                    setDescription(
                      event.target.value
                    )
                  }
                  required
                />

                <label>Price</label>

                <input
                  type="text"
                  value={price}
                  onChange={(event) =>
                    setPrice(
                      event.target.value
                    )
                  }
                  required
                />

                <label>Icon</label>

                <input
                  type="text"
                  value={icon}
                  onChange={(event) =>
                    setIcon(
                      event.target.value
                    )
                  }
                  required
                />
              </>
            )}

            {image && (
              <div className="adminImagePreview">
                <p>
                  Image Preview
                </p>

                <img
                  src={image}
                  alt="Preview"
                />
              </div>
            )}

            <div className="adminFormButtons">
              <button
                type="submit"
                className="adminSaveBtn"
              >
                {editingId !== null
                  ? "Save Changes"
                  : "Add Item"}
              </button>

              {editingId !==
                null && (
                <button
                  type="button"
                  className="adminCancelBtn"
                  onClick={clearForm}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        {/* EXISTING ITEMS */}

        <div className="generatedPanel">
          <h2>
            Existing Items
          </h2>

          {loading && (
            <p>
              Loading...
            </p>
          )}

          {!loading &&
            items.length === 0 && (
              <p className="generatedHint">
                No items found yet.
              </p>
            )}

          <div className="contentList">
            {items.map((item) => (
              <div
                className="contentListItem"
                key={item.id}
              >
                <div>
                  <strong>
                    {item.name}
                  </strong>

                  {item.price && (
                    <p>
                      {item.price}
                    </p>
                  )}
                </div>

                <div className="adminActions">
                  <button
                    className="adminEditBtn"
                    onClick={() =>
                      handleEdit(item)
                    }
                  >
                    ✏️ Edit
                  </button>

                  <button
                    className="adminDeleteBtn"
                    onClick={() =>
                      handleDelete(
                        item.id
                      )
                    }
                  >
                    🗑️ Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContentHelper;