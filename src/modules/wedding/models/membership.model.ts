import { Schema, models, model, type InferSchemaType } from "mongoose";

const membershipSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, required: true, unique: true },
    weddingId: { type: Schema.Types.ObjectId, required: true },
    role: { type: String, required: true, enum: ["ADMIN", "MANAGER"] },
    joinedAt: { type: Date, required: true, default: Date.now },
  },
  { timestamps: true },
);

membershipSchema.index({ weddingId: 1, userId: 1 }, { unique: true });
membershipSchema.index({ weddingId: 1, role: 1 });

export type MembershipDocument = InferSchemaType<typeof membershipSchema> & {
  _id: Schema.Types.ObjectId;
};

export const MembershipModel =
  models.WeddingMembership ||
  model("WeddingMembership", membershipSchema, "wedding_memberships");
