import { Router } from "express";
import { login, register } from "../controllers/auth.controller";
import { validateDto } from "../middleware/validation.middleware";
import { RegisterDto } from "../dto/register.dto";
import { LoginDto } from "../dto/login.dto";

const router = Router();

router.post("/login", validateDto(LoginDto), login);
router.post("/register", validateDto(RegisterDto), register);

export default router;