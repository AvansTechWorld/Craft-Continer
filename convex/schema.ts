import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  crafts: defineTable({
    name: v.string(),
    tagline: v.string(),
    category: v.string(),
    skill: v.string(),
    hours: v.number(),
    length: v.number(),
    width: v.number(),
    height: v.number(),
    use: v.string(),
    uses: v.optional(v.array(v.string())),
    materials: v.array(v.string()),
    shoppingList: v.optional(v.array(v.string())),
    cutList: v.array(v.object({
      name: v.string(),
      qty: v.number(),
      length: v.number(),
      width: v.number(),
      thickness: v.number(),
      note: v.optional(v.string()),
    })),
    steps: v.array(v.object({ title: v.string(), body: v.string() })),
    tools: v.array(v.string()),
    finishSteps: v.array(v.string()),
    safety: v.array(v.string()),
    durability: v.optional(v.string()),
    care: v.optional(v.array(v.string())),
    efficiency: v.optional(v.string()),
    photoStorageId: v.optional(v.id("_storage")),
    createdAt: v.number(),
  }),
});