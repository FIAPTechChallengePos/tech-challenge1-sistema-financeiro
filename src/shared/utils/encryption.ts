/**
 * Criptografia de dados sensíveis .
 * Usado para armazenar token/sessão de forma ofuscada.
 */

const ALG = "AES-GCM";
const KEY_LENGTH = 256;
const SALT = new Uint8Array(16);
const IV_LENGTH = 12;

function getKeyMaterial(secret: string): Promise<CryptoKey> {
  const enc = new TextEncoder();
  return crypto.subtle.importKey(
    "raw",
    enc.encode(secret),
    "PBKDF2",
    false,
    ["deriveBits", "deriveKey"]
  );
}

function deriveKey(keyMaterial: CryptoKey): Promise<CryptoKey> {
  return crypto.subtle.deriveKey(
    {
      name: "PBKDF2",
      salt: SALT,
      iterations: 100000,
      hash: "SHA-256",
    },
    keyMaterial,
    { name: ALG, length: KEY_LENGTH },
    false,
    ["encrypt", "decrypt"]
  );
}

/**
 * Gera uma chave a partir do segredo (use variável de ambiente em produção).
 */
async function getKey(secret: string): Promise<CryptoKey> {
  const keyMaterial = await getKeyMaterial(secret);
  return deriveKey(keyMaterial);
}

/**
 * Criptografa um texto. Retorna string em base64 (iv + ciphertext).
 */
export async function encrypt(plainText: string, secret: string): Promise<string> {
  if (typeof crypto !== "object" || !crypto.subtle) {
    throw new Error("Web Crypto API não disponível");
  }
  const key = await getKey(secret);
  const iv = crypto.getRandomValues(new Uint8Array(IV_LENGTH));
  const enc = new TextEncoder();
  const encrypted = await crypto.subtle.encrypt(
    {
      name: ALG,
      iv,
      tagLength: 128,
    },
    key,
    enc.encode(plainText)
  );
  const combined = new Uint8Array(iv.length + encrypted.byteLength);
  combined.set(iv);
  combined.set(new Uint8Array(encrypted), iv.length);
  return btoa(String.fromCharCode(...combined));
}

/**
 * Descriptografa um texto produzido por encrypt().
 */
export async function decrypt(cipherText: string, secret: string): Promise<string> {
  if (typeof crypto !== "object" || !crypto.subtle) {
    throw new Error("Web Crypto API não disponível");
  }
  const key = await getKey(secret);
  const combined = Uint8Array.from(atob(cipherText), (c) => c.charCodeAt(0));
  const iv = combined.slice(0, IV_LENGTH);
  const data = combined.slice(IV_LENGTH);
  const decrypted = await crypto.subtle.decrypt(
    { name: ALG, iv, tagLength: 128 },
    key,
    data
  );
  return new TextDecoder().decode(decrypted);
}

/**
 * Hash de senha para comparação (não reversível).
 */
export async function hashPassword(password: string): Promise<string> {
  const enc = new TextEncoder();
  const data = await crypto.subtle.digest("SHA-256", enc.encode(password));
  return btoa(String.fromCharCode(...new Uint8Array(data)));
}
