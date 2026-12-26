import bcrypt from "bcryptjs";
import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { v4 as uuid } from "uuid";
import { env } from "../config/env.js";
import { store } from "../data/store.js";
import type { AccountRecord, AuthUser, JwtPayloadShape } from "../types/system.js";

export interface AuthenticatedRequest extends Request {
  user?: JwtPayloadShape;
}

function toAuthUser(account: AccountRecord): AuthUser {
  return {
    id: account.id,
    name: account.name,
    email: account.email,
    role: account.role
  };
}

function issueToken(account: AccountRecord) {
  return jwt.sign(
    {
      sub: account.id,
      email: account.email,
      role: account.role
    } satisfies JwtPayloadShape,
    env.jwtSecret,
    {
      expiresIn: "12h"
    }
  );
}

export async function loginAccount(email: string, password: string) {
  const account = store.accounts.find((item) => item.email.toLowerCase() === email.toLowerCase());

  if (!account) {
    return null;
  }

  const passwordMatches = await bcrypt.compare(password, account.passwordHash);

  if (!passwordMatches) {
    return null;
  }

  account.lastActive = "Just now";

  return {
    token: issueToken(account),
    user: toAuthUser(account)
  };
}

export async function registerAccount(name: string, email: string, password: string) {
  const existingAccount = store.accounts.find((item) => item.email.toLowerCase() === email.toLowerCase());

  if (existingAccount) {
    throw new Error("An account with that email already exists.");
  }

  const account: AccountRecord = {
    id: uuid(),
    name,
    email,
    role: "Analyst",
    passwordHash: await bcrypt.hash(password, 10),
    status: "active",
    lastActive: "Just now"
  };

  store.accounts.unshift(account);

  return {
    token: issueToken(account),
    user: toAuthUser(account)
  };
}

export function authenticateRequest(req: AuthenticatedRequest, res: Response, next: NextFunction) {
  const authorization = req.headers.authorization;

  if (!authorization?.startsWith("Bearer ")) {
    res.status(401).json({ message: "Missing or invalid authorization header." });
    return;
  }

  const token = authorization.replace("Bearer ", "");

  try {
    req.user = jwt.verify(token, env.jwtSecret) as JwtPayloadShape;
    next();
  } catch {
    res.status(401).json({ message: "Invalid or expired token." });
  }
}

export function getProfile(accountId: string) {
  const account = store.accounts.find((item) => item.id === accountId);
  return account ? toAuthUser(account) : null;
}

