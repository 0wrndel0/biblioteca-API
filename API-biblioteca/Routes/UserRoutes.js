import express from "express";
import userController from "../controllers/UserController.js";

const router = express.Router();

router.post("/", userController.createUser);
router.get("/", userController.getAllUser);


router.get("/count", userController.getUserById);
router.get("/:id", userController.getUserById);
router.put("/:id", userController.updateUser);
router.patch('/:id/deactivate', userController.deactivateUser);


export default router;