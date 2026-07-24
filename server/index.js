// server/index.js
//
// Minimal Express proxy so the React app never talks to Anthropic's API
// directly from the browser (which would expose your API key and get
// blocked by CORS anyway).

import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;
const ANTHROPIC_API_KEY = process.env.ANTHROPIC_API_KEY;

if (!ANTHROPIC_API_KEY) {
  console.warn(
    "\n⚠️  ANTHROPIC_API_KEY is not set. Create a .env file in /server with:\n" +
      "    ANTHROPIC_API_KEY=your-key-here\n" +
      "Get a key at https://console.anthropic.com/settings/keys\n"
  );
}

app.use(cors({ origin: ["http://localhost:5173", "http://localhost:5174", "http://localhost:5175"] }));
app.use(express.json({ limit: "15mb" })); // photos as base64 can be a few MB

const PROMPT = `You are reviewing a photo submitted as evidence for a civic infrastructure issue report (e.g. pothole, broken streetlight, garbage, damaged sidewalk, etc.).

Assess two things:
1. AUTHENTICITY: Does this look like a genuine, unedited on-site photo taken by someone reporting a real issue? Or does it show signs of being a stock photo, a screenshot, a stitched/composite image, an AI-generated image, or something pulled from the web (e.g. watermarks, stock-photo branding, unnatural framing, UI chrome visible, suspiciously polished/staged composition)?
2. STALENESS: Does the photo show any visible signs it might be OLD or already resolved/reused (e.g. visible repair work already done, weathering/fading suggesting it's an old photo, a timestamp/metadata overlay, or content that looks unrelated to a "current, unresolved" issue)? Note: you cannot know for certain an issue is already fixed just from one photo, so express this as a caution level, not a certainty.

Also classify the issue itself:
3. CATEGORY: one of "pothole","trash","streetlight","graffiti","sidewalk","water_drainage","other"
4. SEVERITY: one of "low","medium","high"

Respond ONLY with minified JSON, no markdown fences, no preamble, in this exact shape:
{"authenticity":"likely_genuine"|"uncertain"|"likely_not_genuine","staleness":"low_risk"|"medium_risk"|"high_risk","category":"pothole"|"trash"|"streetlight"|"graffiti"|"sidewalk"|"water_drainage"|"other","severity":"low"|"medium"|"high","reasons":["short reason 1","short reason 2"],"summary":"one sentence plain-language summary for the person submitting the report"}`;

app.post("/api/analyze-image", async (req, res) => {
  try {
    const { base64Data, mediaType } = req.body;

    if (!base64Data || !mediaType) {
      return res.status(400).json({ error: "Missing base64Data or mediaType." });
    }
    if (!ANTHROPIC_API_KEY) {
      return res.status(500).json({ error: "Server is missing ANTHROPIC_API_KEY." });
    }

    const anthropicResponse = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-5",
        max_tokens: 500,
        messages: [
          {
            role: "user",
            content: [
              {
                type: "image",
                source: { type: "base64", media_type: mediaType, data: base64Data },
              },
              { type: "text", text: PROMPT },
            ],
          },
        ],
      }),
    });

    if (!anthropicResponse.ok) {
      const errText = await anthropicResponse.text();
      console.error("Anthropic API error:", anthropicResponse.status, errText);
      return res.status(anthropicResponse.status).json({ error: "Anthropic API request failed." });
    }

    const data = await anthropicResponse.json();
    const rawText = data?.content?.find((block) => block.type === "text")?.text;
    if (!rawText) {
      return res.status(502).json({ error: "No analysis returned from model." });
    }

    const cleaned = rawText.replace(/```json|```/g, "").trim();
    const parsed = JSON.parse(cleaned);

    return res.json(parsed);
  } catch (err) {
    console.error("Image analysis proxy error:", err);
    return res.status(500).json({ error: "Internal server error during image analysis." });
  }
});

app.listen(PORT, () => {
  console.log(`✅ Image analysis proxy running at http://localhost:${PORT}`);
});