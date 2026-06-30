import { nanoid } from "nanoid";

export function generateSlug(propertyName) {
    const base = propertyName
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
    return `${base}-${nanoid(6)}`;
}
