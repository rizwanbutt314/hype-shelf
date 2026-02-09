import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

export const getLatest = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db
      .query("recommendations")
      .order("desc")
      .take(6);
  },
});

export const getAll = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db
      .query("recommendations")
      .order("desc")
      .collect();
  },
});

export const add = mutation({
  args: {
    title: v.string(),
    genre: v.string(),
    link: v.string(),
    blurb: v.string(),
    clerkId: v.string(),
  },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      throw new Error("Not authenticated");
    }

    if (identity.subject !== args.clerkId) {
      throw new Error("Unauthorized: user mismatch");
    }

    const user = await ctx.db
      .query("users")
      .withIndex("by_clerkId", (q) => q.eq("clerkId", args.clerkId))
      .unique();

    if (!user) {
      throw new Error("User not found");
    }

    return await ctx.db.insert("recommendations", {
      title: args.title,
      genre: args.genre,
      link: args.link,
      blurb: args.blurb,
      userId: args.clerkId,
      userName: user.name,
      userImageUrl: user.imageUrl,
      isStaffPick: false,
    });
  },
});

export const remove = mutation({
  args: {
    id: v.id("recommendations"),
    clerkId: v.string(),
  },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      throw new Error("Not authenticated");
    }

    if (identity.subject !== args.clerkId) {
      throw new Error("Unauthorized: user mismatch");
    }

    const rec = await ctx.db.get(args.id);
    if (!rec) {
      throw new Error("Recommendation not found");
    }

    const user = await ctx.db
      .query("users")
      .withIndex("by_clerkId", (q) => q.eq("clerkId", args.clerkId))
      .unique();

    if (!user) {
      throw new Error("User not found");
    }

    if (rec.userId !== args.clerkId && user.role !== "admin") {
      throw new Error("Unauthorized: cannot delete this recommendation");
    }

    await ctx.db.delete(args.id);
  },
});

export const toggleStaffPick = mutation({
  args: {
    id: v.id("recommendations"),
    clerkId: v.string(),
  },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      throw new Error("Not authenticated");
    }

    if (identity.subject !== args.clerkId) {
      throw new Error("Unauthorized: user mismatch");
    }

    const user = await ctx.db
      .query("users")
      .withIndex("by_clerkId", (q) => q.eq("clerkId", args.clerkId))
      .unique();

    if (!user || user.role !== "admin") {
      throw new Error("Unauthorized: admin access required");
    }

    const rec = await ctx.db.get(args.id);
    if (!rec) {
      throw new Error("Recommendation not found");
    }

    await ctx.db.patch(args.id, {
      isStaffPick: !rec.isStaffPick,
    });
  },
});
