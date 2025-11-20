import { SignUpPayload } from "../interfaces/signUpPayload";
import dotenv from "dotenv";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { Request, Response } from "express";
import sendError from "../helpers/sendError";
import sendResponse from "../helpers/sendResponse";
import { SignUpPayloadSchema } from "../interfaces/signUpPayload";
import { LogInPayload } from "../interfaces/logInPayload";
import { logInPayloadSchema } from "../interfaces/logInPayload";
import * as yup from "yup";
import db from "../models/index";


//dotenv.config();

const JWT_SECRET= process.env.JWT_SECRET;

const JWT_EXPIRES_IN= process.env.JWT_EXPIRES_IN;


const checkAuth = async (req: Request, res: Response) => {
  return sendResponse(res, 200, "User is authenticated", { user: req.user });
};

const signUp = async (req: Request, res: Response) => {
  try {
    const payload: SignUpPayload = req.body;
    await SignUpPayloadSchema.validate(payload, { abortEarly: false });

    const passwordHash = await bcrypt.hash(payload.password, 10);

    const user = await db.User.create({
      email: payload.email,
      password: passwordHash,
    });

    const token = jwt.sign(
      { id: user.id, email: user.email },
      JWT_SECRET,
      { expiresIn: Number(JWT_EXPIRES_IN) }
    );

    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: Number(JWT_EXPIRES_IN) * 1000
    });

    return sendResponse(res, 201, "User created successfully", {
      user: { id: user.id, email: user.email }
    });

  } catch (e: any) {
    if (e instanceof yup.ValidationError) {
      return sendError(res, 400, "Validation error", e.errors);
    }
    if (e.name === "SequelizeUniqueConstraintError") {
      return sendError(res, 409, "Email already registered", e);
    }
    return sendError(res, 500, "Server error", e.message);
  }
};

const logIn = async (req: Request, res: Response) => {
  try {
    const payload: LogInPayload = req.body;
    await logInPayloadSchema.validate(payload, { abortEarly: false });

    const user = await db.User.findOne({ where: { email: payload.email } });;
    if (!user || !(await bcrypt.compare(payload.password, user.password))) {
      return sendError(res, 401, "Invalid email or password", {});
    }

    const token = jwt.sign(
      { id: user.id, email: user.email },
      JWT_SECRET,
      { expiresIn: Number(JWT_EXPIRES_IN) }
    );

    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: Number(JWT_EXPIRES_IN) * 1000
    });

    return sendResponse(res, 200, "User logged in successfully", {
      user: { id: user.id, email: user.email },
    });

  } catch (e: any) {
    if (e instanceof yup.ValidationError) {
      return sendError(res, 400, "Validation error", e.errors);
    }
    return sendError(res, 500, "Server error", e.message);
  }
};


const logout = async (req: Request, res: Response) => {
  res.clearCookie("token");
  return sendResponse(res, 200, "User logged out successfully", {});
}

export default { signUp, logIn, checkAuth, logout };