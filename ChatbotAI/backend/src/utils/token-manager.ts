import { NextFunction, Request, Response } from "express";
import jwt, { Jwt, JwtPayload, SignOptions } from "jsonwebtoken";
import { COOKIE_NAME } from "./constants.js";
import { error } from "node:console";

export const createToken = (
  id: string,
  email: string,
  expiresIn: SignOptions["expiresIn"]
) => {
  const payload = { id, email };

  const secret = process.env.JWT_SECRET!;

  return jwt.sign(payload, secret, {
    expiresIn,
  });
};

export const verifyToken = async (req: Request, res: Response, next: NextFunction) => {
  const token = req.signedCookies[`${COOKIE_NAME}`];

  if (!token || token.trim() === "") {
    return res.status(401).json({ message: "Token Not Received" });
  }
  return new Promise<void>((resolve, reject) => {
    return jwt.verify(token, process.env.JWT_SECRET!, (error: jwt.VerifyErrors | null, success: JwtPayload | string | undefined) => {
      if (error) {
        reject(error.message);
        return res.status(401).json({ message: "Token Expired" });
      } else {
        resolve();
        res.locals.jwtData = success;
        return next();
      }
    })
  })
}; 