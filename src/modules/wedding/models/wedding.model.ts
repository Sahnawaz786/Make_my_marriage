import { Schema, models, model, type InferSchemaType } from "mongoose";

const locationSchema = new Schema(
  {
    formattedAddress: String,
    city: String,
    state: String,
    country: String,
    latitude: Number,
    longitude: Number,
    googlePlaceId: String,
  },
  { _id: false },
);

const websiteSchema = new Schema(
  {
    slug: { type: String, required: true },
    theme: { type: String, required: true, default: "CLASSIC" },
    isPublished: { type: Boolean, required: true, default: false },
    welcomeMessage: String,
  },
  { _id: false },
);

const gallerySchema = new Schema(
  {
    // Decision: store stable raw token so organisers can retrieve gallery/QR URL.
    // Exclude from ordinary API projections; never log.
    token: { type: String, required: true },
    isEnabled: { type: Boolean, required: true, default: true },
    guestUploadsEnabled: { type: Boolean, required: true, default: true },
  },
  { _id: false },
);

const livestreamSchema = new Schema(
  {
    youtubeUrl: String,
    isEnabled: { type: Boolean, required: true, default: false },
  },
  { _id: false },
);

const weddingSchema = new Schema(
  {
    brideName: { type: String, required: true, trim: true },
    groomName: { type: String, required: true, trim: true },
    title: String,
    description: String,
    weddingDate: { type: String, required: true },
    timeZone: { type: String, required: true, default: "Asia/Kolkata" },
    coverImageObjectKey: String,
    location: locationSchema,
    website: { type: websiteSchema, required: true },
    gallery: { type: gallerySchema, required: true },
    livestream: { type: livestreamSchema, required: true, default: () => ({}) },
    createdByUserId: { type: Schema.Types.ObjectId, required: true },
    deletedAt: Date,
  },
  { timestamps: true },
);

weddingSchema.index({ "website.slug": 1 }, { unique: true });
weddingSchema.index({ "gallery.token": 1 }, { unique: true });

export type WeddingDocument = InferSchemaType<typeof weddingSchema> & {
  _id: Schema.Types.ObjectId;
};

export const WeddingModel =
  models.Wedding || model("Wedding", weddingSchema, "weddings");
