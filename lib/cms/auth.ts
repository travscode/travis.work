import "server-only";
import crypto from "node:crypto";
import { promisify } from "node:util";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getDoc, setDoc } from "@/lib/cms/store";

const scrypt = promisify(crypto.scrypt) as (pw: string, salt: string, len: number) => Promise<Buffer>;

export interface User {
  id: string;
  email: string;
  name?: string;
  passwordHash: string; // "salt:hash", scrypt
  createdAt: string;
}

const COOKIE = "tw_admin";
const SESSION_DAYS = 30;

export const getUsers = () => getDoc<User[]>("users", []);
export const hasUsers = async () => (await getUsers()).length > 0;

async function hashPassword(password: string) {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = await scrypt(password, salt, 64);
  return `${salt}:${hash.toString("hex")}`;
}

async function checkPassword(password: string, stored: string) {
  const [salt, hex] = stored.split(":");
  if (!salt || !hex) return false;
  const hash = await scrypt(password, salt, 64);
  const expected = Buffer.from(hex, "hex");
  return expected.length === hash.length && crypto.timingSafeEqual(hash, expected);
}

/** Signing key for session cookies: ADMIN_SECRET if set, otherwise one generated and kept in the store. */
async function secret() {
  if (process.env.ADMIN_SECRET) return process.env.ADMIN_SECRET;
  let s = await getDoc<string | null>("secret", null);
  if (!s) {
    s = crypto.randomBytes(32).toString("hex");
    await setDoc("secret", s);
  }
  return s;
}

const sign = async (payload: string) =>
  crypto.createHmac("sha256", await secret()).update(payload).digest("base64url");

async function startSession(userId: string) {
  const expires = Date.now() + SESSION_DAYS * 864e5;
  const payload = `${userId}.${expires}`;
  (await cookies()).set(COOKIE, `${payload}.${await sign(payload)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: new Date(expires),
  });
}

export async function currentUser(): Promise<User | null> {
  const value = (await cookies()).get(COOKIE)?.value;
  if (!value) return null;
  const [id, expires, sig] = value.split(".");
  if (!id || !expires || !sig || Number(expires) < Date.now()) return null;
  const expected = await sign(`${id}.${expires}`);
  if (sig.length !== expected.length || !crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return null;
  return (await getUsers()).find((u) => u.id === id) ?? null;
}

/** For admin pages and actions: bounce to login (or signup, if nobody has an account yet). */
export async function requireUser() {
  const user = await currentUser();
  if (user) return user;
  redirect((await hasUsers()) ? "/admin/login" : "/admin/signup");
}

export async function signUp(email: string, password: string, name?: string) {
  const users = await getUsers();
  // Only the very first account can sign itself up
  if (users.length > 0) throw new Error("Sign up is closed. Log in instead.");
  if (!/^\S+@\S+\.\S+$/.test(email)) throw new Error("That email doesn't look right.");
  if (password.length < 8) throw new Error("Use at least 8 characters for your password.");
  const user: User = {
    id: crypto.randomUUID(),
    email: email.toLowerCase().trim(),
    name: name?.trim() || undefined,
    passwordHash: await hashPassword(password),
    createdAt: new Date().toISOString(),
  };
  await setDoc("users", [user]);
  await startSession(user.id);
}

export async function logIn(email: string, password: string) {
  const user = (await getUsers()).find((u) => u.email === email.toLowerCase().trim());
  if (!user || !(await checkPassword(password, user.passwordHash))) {
    throw new Error("Wrong email or password.");
  }
  await startSession(user.id);
}

export async function logOut() {
  (await cookies()).delete(COOKIE);
}
