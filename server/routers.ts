import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import {
  getAllCategories,
  getCategoryBySlug,
  getAllProducts,
  getProductBySlug,
  getProductById,
  getProductsByCategory,
  getCartById,
  getCartItems,
  addCartItem,
  removeCartItem,
  updateCartItemQuantity,
} from "./db";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  categories: router({
    list: publicProcedure.query(async () => {
      return getAllCategories();
    }),
    getBySlug: publicProcedure.input((val) => {
      if (typeof val !== "string") throw new Error("Invalid input");
      return val;
    }).query(async ({ input }) => {
      return getCategoryBySlug(input);
    }),
  }),

  products: router({
    list: publicProcedure.query(async () => {
      return getAllProducts();
    }),
    getBySlug: publicProcedure.input((val) => {
      if (typeof val !== "string") throw new Error("Invalid input");
      return val;
    }).query(async ({ input }) => {
      return getProductBySlug(input);
    }),
    getById: publicProcedure.input((val) => {
      if (typeof val !== "number") throw new Error("Invalid input");
      return val;
    }).query(async ({ input }) => {
      return getProductById(input);
    }),
    getByCategory: publicProcedure.input((val) => {
      if (typeof val !== "number") throw new Error("Invalid input");
      return val;
    }).query(async ({ input }) => {
      return getProductsByCategory(input);
    }),
  }),

  cart: router({
    get: publicProcedure.input((val) => {
      if (typeof val !== "number") throw new Error("Invalid input");
      return val;
    }).query(async ({ input: cartId }) => {
      const cart = await getCartById(cartId);
      if (!cart) return null;
      const items = await getCartItems(cartId);
      return { ...cart, items };
    }),
    addItem: publicProcedure.input((val) => {
      if (typeof val !== "object" || val === null) throw new Error("Invalid input");
      const { cartId, productId, quantity } = val as any;
      if (typeof cartId !== "number" || typeof productId !== "number" || typeof quantity !== "number") {
        throw new Error("Invalid input");
      }
      return { cartId, productId, quantity };
    }).mutation(async ({ input }) => {
      const product = await getProductById(input.productId);
      if (!product) throw new Error("Product not found");
      return addCartItem(input.cartId, input.productId, input.quantity, product.price);
    }),
    removeItem: publicProcedure.input((val) => {
      if (typeof val !== "number") throw new Error("Invalid input");
      return val;
    }).mutation(async ({ input: cartItemId }) => {
      return removeCartItem(cartItemId);
    }),
    updateItemQuantity: publicProcedure.input((val) => {
      if (typeof val !== "object" || val === null) throw new Error("Invalid input");
      const { cartItemId, quantity } = val as any;
      if (typeof cartItemId !== "number" || typeof quantity !== "number") {
        throw new Error("Invalid input");
      }
      return { cartItemId, quantity };
    }).mutation(async ({ input }) => {
      return updateCartItemQuantity(input.cartItemId, input.quantity);
    }),
  }),
});

export type AppRouter = typeof appRouter;
