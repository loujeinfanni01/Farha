import { describe, it, expect, beforeAll } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

function createPublicContext(): TrpcContext {
  return {
    user: null,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: () => {},
    } as TrpcContext["res"],
  };
}

describe("Products Router", () => {
  const ctx = createPublicContext();
  const caller = appRouter.createCaller(ctx);

  describe("products.list", () => {
    it("should return an array of products", async () => {
      const result = await caller.products.list();
      expect(Array.isArray(result)).toBe(true);
    });
  });

  describe("products.getBySlug", () => {
    it("should return null for non-existent product", async () => {
      const result = await caller.products.getBySlug("non-existent-product");
      expect(result).toBeUndefined();
    });
  });

  describe("products.getById", () => {
    it("should return null for non-existent product ID", async () => {
      const result = await caller.products.getById(99999);
      expect(result).toBeUndefined();
    });
  });
});

describe("Categories Router", () => {
  const ctx = createPublicContext();
  const caller = appRouter.createCaller(ctx);

  describe("categories.list", () => {
    it("should return an array of categories", async () => {
      const result = await caller.categories.list();
      expect(Array.isArray(result)).toBe(true);
    });
  });

  describe("categories.getBySlug", () => {
    it("should return null for non-existent category", async () => {
      const result = await caller.categories.getBySlug("non-existent-category");
      expect(result).toBeUndefined();
    });
  });
});

describe("Cart Router", () => {
  const ctx = createPublicContext();
  const caller = appRouter.createCaller(ctx);

  describe("cart.get", () => {
    it("should return null for non-existent cart", async () => {
      const result = await caller.cart.get(99999);
      expect(result).toBeNull();
    });
  });
});
