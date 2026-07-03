const mongoose = require("mongoose");

const chatSchema = new mongoose.Schema(
  {
    // Unique conversation ID
    conversationId: {
      type: String,
      required: true,
      index: true,
    },

    // Who sent the message
    sender: {
      type: String,
      enum: ["user", "ai"],
      required: true,
    },

    // Message content
    message: {
      type: String,
      required: true,
      trim: true,
    },

    // Conversation title
    title: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

// Create indexes for faster queries
chatSchema.index({ conversationId: 1, createdAt: 1 });

module.exports = mongoose.model("Chat", chatSchema);