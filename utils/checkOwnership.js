

import Property from "../models/property.model.js";

export const checkPropertyOwnership = async (propertyId, ownerId) => {
    const property = await Property.findById(propertyId);

    if (!property) {
        throw new Error("Property not found");
    }

    if (property.owner.toString() !== ownerId) {
        throw new Error("Unauthorized");
    }

    return property;
};