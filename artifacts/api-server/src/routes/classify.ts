import { Router } from "express";
import Anthropic from "@anthropic-ai/sdk";

const classifyRouter = Router();

const anthropic = new Anthropic({
  apiKey: process.env.AI_INTEGRATIONS_ANTHROPIC_API_KEY,
  baseURL: process.env.AI_INTEGRATIONS_ANTHROPIC_BASE_URL,
});

const SYSTEM_PROMPT = `You are an expert in Indian municipal solid waste management. Classify the given waste item for an Indian household. Consider city-specific rules where relevant. Respond ONLY in raw JSON (no markdown, no backticks) with exactly these fields:
{
  "item": string,
  "category": one of ["Wet Waste", "Dry Waste", "Hazardous Waste", "E-Waste", "Sanitary Waste", "Garden Waste"],
  "bin_color": one of ["Green", "Blue", "Red", "Black"],
  "recyclable": boolean,
  "disposal_tip": string (1 sentence, mention kabadiwala/BBMP/BMC/local body where relevant),
  "confidence": one of ["high", "medium", "low"],
  "india_specific_note": string (mention if item differs by material e.g. clay vs plastic, or festival context)
}`;

classifyRouter.post("/classify", async (req, res) => {
  try {
    const { text, imageBase64, mimeType, city = "Mumbai" } = req.body as {
      text?: string;
      imageBase64?: string;
      mimeType?: string;
      city?: string;
    };

    if (!text && !imageBase64) {
      res.status(400).json({ error: "Either text or imageBase64 is required" });
      return;
    }

    let userContent: Anthropic.MessageParam["content"];

    if (imageBase64 && mimeType) {
      const validMimeTypes = [
        "image/jpeg",
        "image/png",
        "image/gif",
        "image/webp",
      ];
      const safeMimeType = validMimeTypes.includes(mimeType)
        ? (mimeType as "image/jpeg" | "image/png" | "image/gif" | "image/webp")
        : "image/jpeg";

      userContent = [
        {
          type: "image",
          source: {
            type: "base64",
            media_type: safeMimeType,
            data: imageBase64,
          },
        },
        {
          type: "text",
          text: `City: ${city}. Item: see image`,
        },
      ];
    } else {
      userContent = `City: ${city}. Item: ${text}`;
    }

    const message = await anthropic.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 1024,
      system: SYSTEM_PROMPT,
      messages: [
        {
          role: "user",
          content: userContent,
        },
      ],
    });

    const rawText =
      message.content[0].type === "text" ? message.content[0].text : "";

    let parsed;
    try {
      parsed = JSON.parse(rawText.trim());
    } catch {
      req.log.error({ rawText }, "Failed to parse Claude response as JSON");
      res.status(500).json({ error: "Failed to parse classification response" });
      return;
    }

    res.json(parsed);
  } catch (err) {
    req.log.error({ err }, "Error classifying waste item");
    res.status(500).json({ error: "Classification failed. Please try again." });
  }
});

export default classifyRouter;
