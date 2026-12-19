import "server-only";
import { randomBytes, scrypt, timingSafeEqual, createHash } from "node:crypto";

// Senhas com scrypt (sal aleatório por senha). Formato guardado: scrypt$N$r$p$sal$hash (base64url).
const N = 16384;
const R = 8;
const P = 1;
const KEYLEN = 32;

function derive(password: string, salt: Buffer, n: number, r: number, p: number): Promise<Buffer> {
  return new Promise((resolve, reject) =>
    scrypt(password.normalize("NFKC"), salt, KEYLEN, { N: n, r, p, maxmem: 64 * 1024 * 1024 }, (err, key) => (err ? reject(err) : resolve(key))),
  );
}

export async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16);
  const key = await derive(password, salt, N, R, P);
  return `scrypt$${N}$${R}$${P}$${salt.toString("base64url")}$${key.toString("base64url")}`;
}

export async function verifyPassword(password: string, stored: string | null | undefined): Promise<boolean> {
  if (!stored) return false;
  const [alg, n, r, p, salt, hash] = stored.split("$");
  if (alg !== "scrypt" || !salt || !hash) return false;
  const expected = Buffer.from(hash, "base64url");
  const key = await derive(password, Buffer.from(salt, "base64url"), Number(n), Number(r), Number(p));
  return key.length === expected.length && timingSafeEqual(key, expected);
}

/** Regra mínima de senha: 10 caracteres ou mais. */
export const passwordProblem = (password: string) =>
  password.length < 10 ? "Use uma senha com 10 caracteres ou mais." : password.length > 200 ? "Senha longa demais." : null;

/** Token aleatório (cookie de sessão, código de primeiro acesso). */
export const randomToken = (bytes = 32) => randomBytes(bytes).toString("base64url");

/** Código de primeiro acesso fácil de digitar: 12 caracteres sem letras parecidas (ex. K7QM-4TZP-9WXR). */
export function setupCode(): string {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = randomBytes(12);
  const chars = Array.from(bytes, (b) => alphabet[b % alphabet.length]);
  return `${chars.slice(0, 4).join("")}-${chars.slice(4, 8).join("")}-${chars.slice(8).join("")}`;
}

export const normalizeCode = (code: string) => code.toUpperCase().replace(/[^A-Z0-9]/g, "");

export const sha256 = (value: string) => createHash("sha256").update(value).digest("hex");
