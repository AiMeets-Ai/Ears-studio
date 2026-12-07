import { Router } from "express";

const router = Router();

router.post("/generate", async (req, res) => {
  const { prompt, files = [] } = req.body || {};

  if (typeof prompt !== "string" || !prompt.trim()) {
    return res.status(400).json({
      error: "A prompt is required."
    });
  }

  if (!process.env.GROQ_API_KEY) {
    return res.status(503).json({
      error: "AI is not connected yet. Add GROQ_API_KEY to the server environment to enable generation."
    });
  }

  try {
    const response = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${process.env.GROQ_API_KEY}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: process.env.GROQ_MODEL || "llama-3.3-70b-versatile",
          temperature: 0.2,
          messages: [
            {
              role: "system",
              content: "You are the coding assistant inside EARS Studio. Return JSON only in this shape: {\"message\":\"brief summary\",\"files\":[{\"name\":\"filename\",\"type\":\"file extension\",\"content\":\"complete file content\"}]}. Include all files that should remain in the project."
            },
            {
              role: "user",
              content: JSON.stringify({ prompt, files })
            }
          ],
          response_format: {
            type: "json_object"
          }
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({
        error: data.error?.message || "The AI provider rejected the request."
      });
    }

    const result = JSON.parse(
      data.choices?.[0]?.message?.content || "{}"
    );

    if (!Array.isArray(result.files)) {
      return res.status(502).json({
        error: "The AI response did not contain a valid files array."
      });
    }

    return res.json(result);

  } catch (error) {
    console.error("AI generation failed:", error);

    return res.status(502).json({
      error: "Could not complete the AI request."
    });
  }
});

export default router;