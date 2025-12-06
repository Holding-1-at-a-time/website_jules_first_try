import { query as queryGeneric, mutation as mutationGeneric } from "convex/server";

const query = queryGeneric;
const mutation = mutationGeneric;
import { v } from "convex/values";

// Simple lookup for basic page rendering
export const getBySlug = query({
  args: { slug: v.string() },
  handler: async (ctx, args) => {
    // Uses the "by_slug" index. This is extremely fast and scalable.
    // It avoids scanning the entire table to find a match.
    return await ctx.db
      .query("pillarPages")
      .withIndex("by_slug", (q) => q.eq("slug", args.slug))
      .unique();
  },
});

// Composite Query: Fetches the Pillar Page AND all its related Cluster Pages.
// This allows the frontend to render the sidebar navigation immediately.
export const getWithClusters = query({
  args: { slug: v.string() },
  handler: async (ctx, args) => {
    // 1. Fetch the Parent (Pillar) Page
    const pillar = await ctx.db
      .query("pillarPages")
      .withIndex("by_slug", (q) => q.eq("slug", args.slug))
      .unique();

    if (!pillar) return null;

    // 2. Fetch all Child (Cluster) Pages linked to this parent.
    // Using "by_pillar" index ensures we only grab relevant records.
    // .collect() executes the query and returns an array.
    const clusters = await ctx.db
      .query("clusterPages")
      .withIndex("by_pillar", (q) => q.eq("pillarPageId", pillar._id))
      .collect();

    // Return both data sets in one object to minimize network round-trips.
    return { pillar, clusters };
  },
});

export const createPillarPage = mutation({
  args: {
    slug: v.string(),
    serviceName: v.string(),
    title: v.string(),
    metaDescription: v.string(),
    content: v.string(),
    keywords: v.array(v.string()),
    updatedAt: v.number(),
    createdAt: v.number(),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("pillarPages", args);
  },
});
