import Location from "../models/location.model.js";

export const addUserAddress = async (req, res) => {
    try {
        const { name, address, latitude, longitude, city, state, country } = req.body;

        
        const userId = req.user.id;

        if (!name || !address || !latitude || !longitude || !city || !state || !country) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const newLocation = await Location.create({
            userId,
            name,
            address,
            latitude,
            longitude,
            city,
            state,
            country,
        });

        res.status(201).json({
            message: "Address added successfully",
            location: newLocation,
        });

    } catch (error) {
        res.status(500).json({
            message: "Error adding address",
            error: error.message,
        });
    }
};
