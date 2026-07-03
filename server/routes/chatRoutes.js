const express = require("express");
const router = express.Router();

const Chat = require("../models/Chat");
const { getGeminiResponse } = require("../services/geminiService");

// ======================================================
// GET ALL CONVERSATIONS
// ======================================================

router.get("/conversations", async (req, res) => {
  try {
    const conversations = await Chat.aggregate([
      {
        $group: {
          _id: "$conversationId",
          title: { $first: "$title" },
          lastMessage: { $last: "$message" },
          updatedAt: { $last: "$updatedAt" },
        },
      },
      {
        $sort: {
          updatedAt: -1,
        },
      },
    ]);

    res.json({
      success: true,
      conversations,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch conversations.",
    });
  }
});

// ======================================================
// GET SINGLE CONVERSATION
// ======================================================

router.get("/:conversationId", async (req, res) => {
  try {
    const chats = await Chat.find({
      conversationId: req.params.conversationId,
    }).sort({
      createdAt: 1,
    });

    res.json({
      success: true,
      messages: chats,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to load conversation.",
    });
  }
});

// ======================================================
// SEND MESSAGE
// ======================================================

router.post("/", async (req, res) => {
  try {
    const { message, conversationId } = req.body;

    if (!message || message.trim() === "") {
      return res.status(400).json({
        success: false,
        message: "Message cannot be empty.",
      });
    }

    const chatId = conversationId || `chat_${Date.now()}`;

    const existingConversation = await Chat.findOne({
      conversationId: chatId,
    });

    const title = existingConversation
      ? existingConversation.title
      : message.substring(0, 40);

    // Save user message
    await Chat.create({
      conversationId: chatId,
      sender: "user",
      message,
      title,
    });

    // Gemini reply
    const reply = await getGeminiResponse(message);

    // Save AI reply
    await Chat.create({
      conversationId: chatId,
      sender: "ai",
      message: reply,
      title,
    });

    res.json({
      success: true,
      conversationId: chatId,
      reply,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to send message.",
    });
  }
});

// ======================================================
// DELETE CONVERSATION
// ======================================================

router.delete("/:conversationId", async (req, res) => {
  try {
    await Chat.deleteMany({
      conversationId: req.params.conversationId,
    });

    res.json({
      success: true,
      message: "Conversation deleted successfully.",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to delete conversation.",
    });
  }
});

module.exports = router;