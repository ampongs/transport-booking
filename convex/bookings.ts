import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const createBooking = mutation({
  args: {
    customerName: v.string(),
    customerPhone: v.string(),
    pickupAddress: v.string(),
    deliveryAddress: v.string(),
    deliveryDate: v.string(),
    moversAdded: v.boolean(),
    notes: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const bookingId = await ctx.db.insert("bookings", {
      ...args,
      status: "pending",
    });
    return bookingId;
  },
});

export const getBookings = query({
  handler: async (ctx) => {
    return await ctx.db.query("bookings").collect();
  },
});