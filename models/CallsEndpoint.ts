import mongoose, { Schema } from "mongoose";

const CallsEndpointSchema = new Schema(
  {
    idUser: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    idProjectEndpoint: {
      type: Schema.Types.ObjectId,
      ref: "ProjectEndpoint",
      required: true,
    },
    method: {
      type: String,
      required: true,
    },
    path: {
      type: String,
      required: true,
    },
    headers: {
      type: Schema.Types.Mixed,
      default: {},
    },
    query: {
      type: Schema.Types.Mixed,
      default: {},
    },
    contentType: {
      type: String,
      default: "",
    },
    body: {
      type: Schema.Types.Mixed,
      default: null,
    },
    responseStatus: {
      type: Number,
      default: 200,
    },
    responseTime: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: { createdAt: true, updatedAt: false },
  }
);

export const CallsEndpoint =
  mongoose.models.CallsEndpoint ||
  mongoose.model("CallsEndpoint", CallsEndpointSchema);
