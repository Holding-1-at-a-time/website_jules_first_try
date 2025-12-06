import { query as queryGeneric, mutation as mutationGeneric } from "convex/server";

const query = queryGeneric;
const mutation = mutationGeneric;
import { v } from "convex/values";

export const getByPillarAndSlug = query({
  args: {
    pillarSlug: v.string(),
    slug: v.string(),
  },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("clusterPages")
      .withIndex("by_pillar_and_slug", (q) =>
        q.eq("pillarSlug", args.pillarSlug).eq("slug", args.slug)
      )
      .unique();
  },
});

export const createClusterPage = mutation({
    args: {
        slug: v.string(),
        pillarSlug: v.string(),
        title: v.string(),
        metaDescription: v.string(),
        content: v.string(),
        keywords: v.array(v.string()),
    },
    handler: async (ctx, args) => {
        const pillar = await ctx.db
            .query("pillarPages")
            .withIndex("by_slug", (q) => q.eq("slug", args.pillarSlug))
            .unique();

        if (!pillar) {
            throw new Error(`Pillar page with slug "${args.pillarSlug}" not found.`);
        }

        // This is a bit of a hack, but we need to remove the pillarSlug from the args
        // before inserting into the database, as it's not a field in the table.
        const { pillarSlug, ...clusterData } = args;

        return await ctx.db.insert("clusterPages", {
            ...clusterData,
            pillarPageId: pillar._id,
            pillarSlug: args.pillarSlug,
            relatedClusterIds: [], // Initialize with an empty array
        });
    },
});

export const updateClusterRelationships = mutation({
    args: {
        clusterSlug: v.string(),
        relatedClusterIds: v.array(v.id("clusterPages")),
    },
    handler: async (ctx, args) => {
        const cluster = await ctx.db
            .query("clusterPages")
            .withIndex("by_slug", (q) => q.eq("slug", args.clusterSlug))
            .unique();

        if (!cluster) {
            throw new Error(`Cluster page with slug "${args.clusterSlug}" not found.`);
        }

        await ctx.db.patch(cluster._id, {
            relatedClusterIds: args.relatedClusterIds,
        });
    },
});
