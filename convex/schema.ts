import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  bookings: defineTable({
    customerName: v.string(),
    customerPhone: v.string(),
    pickupAddress: v.string(),
    deliveryAddress: v.string(),
    deliveryDate: v.string(),
    moversAdded: v.boolean(),
    status: v.string(),
    notes: v.optional(v.string()),
  }),
});
