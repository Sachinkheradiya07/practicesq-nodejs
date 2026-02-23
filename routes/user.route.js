import { registerUser, userLogin ,getAllUsers} from "../controller/user.controller.js";


import express from "express";
const router = express.Router();

router.post("/register", registerUser);
router.post("/login", userLogin);
router.post("/allusers", getAllUsers);

export default router;