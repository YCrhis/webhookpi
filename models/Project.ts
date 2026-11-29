import mongoose from "mongoose";

const ProjectEndpointSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "The name is required"],
      trim: true,
    },
    idUser: {
      type: String,
      required: [true, "The id User is required"],
    },
    isActive: {
      type: Boolean,
      default: true,
      required: true,
    },
    projectName: {
      type: String,
      default: "webhookpi",
    },
    endpointId: {
      type: String,
      required: [true, "The id is required"],
    },
  },
  {
    timestamps: true,
  },
);

ProjectEndpointSchema.index(
  { email: 1 },
  {
    unique: true,
    partialFilterExpression: { email: { $type: "string" } },
  },
);

const ProjectEndpoint = mongoose.models.ProjectEndpoint || mongoose.model("ProjectEndpoint", ProjectEndpointSchema);

export default ProjectEndpoint ;
