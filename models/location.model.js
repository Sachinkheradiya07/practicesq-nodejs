import { DataTypes } from "sequelize";
import db from "../helper/db.js";

const Location = db.define("location", {
    userId: {
    type: DataTypes.INTEGER,
    allowNull: false,  
   },
    name: {
        type: DataTypes.STRING,
        allowNull: false,
    },

    address: {
        type: DataTypes.STRING,
        allowNull: false,
    },

    latitude: {
        type: DataTypes.DECIMAL(10, 8), // 👈 very important
        allowNull: false,
    },

    longitude: {
        type: DataTypes.DECIMAL(11, 8),
        allowNull: false,
    },

    city: {
        type: DataTypes.STRING,
        allowNull: true,
    },

    state: {
        type: DataTypes.STRING,
        allowNull: true,
    },

    country: {
        type: DataTypes.STRING,
        allowNull: true,
    },

}, {
    tableName: "locations",
    timestamps: true,
});

export default Location;
