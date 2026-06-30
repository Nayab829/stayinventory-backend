import Property from "../models/property.model.js";
import { generateSlug } from "../utils/slugify.js";

export const createProperty = async (req, res) => {
    const { propertyName, contactNumber, whatsappNumber, state, region, address, email } = req.body;

    if (!propertyName || !contactNumber || !whatsappNumber || !state || !region || !address || !email) {
        return res.status(400).json({ success: false, message: "All required fields are mandatory." });
    }

    try {
        const slug = generateSlug(propertyName);
        const property = await Property.create({
            owner: req.user._id,   // fixed: was req.user.id
            propertyName, contactNumber, whatsappNumber, state, region, address, email, slug,
        });
        return res.status(201).json({ success: true, property });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ success: false, message: "Something went wrong." });
    }
};

export const getOwnerProperties = async (req, res) => {
    try {
        const properties = await Property.find({ owner: req.params.ownerId });
        return res.json(properties);
    } catch {
        return res.status(500).json({ error: "Internal server error" });
    }
};

export const getPropertyById = async (req, res) => {
    try {
        const property = await Property.findById(req.params.id);
        if (!property) return res.status(404).json({ error: "Not found" });
        return res.json(property);
    } catch {
        return res.status(500).json({ error: "Internal server error" });
    }
};

export const getPropertyBySlug = async (req, res) => {
    try {
        const property = await Property.findOne({ slug: req.params.slug });
        if (!property) return res.status(404).json({ success: false, message: "Property not found" });
        return res.json(property);
    } catch {
        return res.status(500).json({ success: false, message: "Internal Server Error" });
    }
};
