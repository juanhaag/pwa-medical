"use client";

import { useCallback } from "react";
import CryptoJS from "crypto-js";

const KEY_SIZE = 256;
const ITERATIONS = 10000;

export function useEncryption() {
  const encrypt = useCallback((plainText: string, passphrase: string): string => {
    const salt = CryptoJS.lib.WordArray.random(128 / 8);
    const iv = CryptoJS.lib.WordArray.random(128 / 8);
    const key = CryptoJS.PBKDF2(passphrase, salt, {
      keySize: KEY_SIZE / 32,
      iterations: ITERATIONS,
    });

    const encrypted = CryptoJS.AES.encrypt(plainText, key, {
      iv,
      padding: CryptoJS.pad.Pkcs7,
      mode: CryptoJS.mode.CBC,
    });

    return [
      salt.toString(),
      iv.toString(),
      encrypted.toString(),
    ].join("::");
  }, []);

  const decrypt = useCallback((cipherText: string, passphrase: string): string | null => {
    try {
      const [saltHex, ivHex, encrypted] = cipherText.split("::");
      if (!saltHex || !ivHex || !encrypted) return null;

      const salt = CryptoJS.enc.Hex.parse(saltHex);
      const iv = CryptoJS.enc.Hex.parse(ivHex);
      const key = CryptoJS.PBKDF2(passphrase, salt, {
        keySize: KEY_SIZE / 32,
        iterations: ITERATIONS,
      });

      const decrypted = CryptoJS.AES.decrypt(encrypted, key, {
        iv,
        padding: CryptoJS.pad.Pkcs7,
        mode: CryptoJS.mode.CBC,
      });

      const result = decrypted.toString(CryptoJS.enc.Utf8);
      return result || null;
    } catch {
      return null;
    }
  }, []);

  return { encrypt, decrypt };
}
