import { mutation as mutationGeneric } from "convex/server";

const mutation = mutationGeneric;
import { v } from "convex/values";

export const createReview = mutation({
  args: {
    serviceSlug: v.optional(v.string()),
    customerName: v.string(),
    rating: v.number(),
    comment: v.string(),
    isVerified: v.boolean(),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("reviews", {
      ...args,
      createdAt: Date.now(),
    });
  },
});
