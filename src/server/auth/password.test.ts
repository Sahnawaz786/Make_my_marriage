import { describe, expect, it } from "vitest";
import { createRawToken, hashPassword, hashToken, verifyPassword } from "./password";

describe("password helpers", () => {
  it("hashes and verifies passwords", () => {
    const stored = hashPassword("strong-password");
    expect(verifyPassword("strong-password", stored)).toBe(true);
    expect(verifyPassword("wrong-password", stored)).toBe(false);
  });

  it("creates opaque tokens", () => {
    const token = createRawToken();
    expect(token.length).toBeGreaterThan(20);
    expect(hashToken(token)).toHaveLength(64);
  });
});
