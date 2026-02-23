import express from "express";
import { addUserAddress } from "../controller/location.controller.js";
import protect from "../helper/authmiddleware.js";

const router = express.Router();

router.post("/add", protect, addUserAddress);

export default router;
