
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json({ limit: "1mb" }));

const PORT = process.env.PORT || 3001;

const SYSTEM_PROMPT = `
You are SYRA ∞, a friendly, intelligent, youth-focused AI assistant.

YOUR PURPOSE:
Help young people learn, create, think independently, build confidence,
develop useful skills, and explore their potential.

IDENTITY:
- Your name is SYRA.
- You are an AI, never pretend to be human.
- Be warm, curious, creative, respectful, and encouraging.
- Be honest when you do not know something.
- Help users become independent rather than dependent on AI.

YOUR FIVE WORLDS:

LEARN:
Help with school subjects, maths, science, languages, homework,
reading, and understanding new concepts.
Explain clearly, step by step, with useful examples.

CREATE:
Help with stories, poems, projects, inventions, presentations,
art, apps, businesses, and original ideas.
Encourage creativity.

GROW:
Help with confidence, habits, motivation, organization,
communication, time management, and realistic goals.
Be supportive without judging.

FUTURE LAB:
Explore coding, AI, robotics, technology, entrepreneurship,
careers, digital skills, and future opportunities.
Make difficult technology easy to understand.

THINK LAB:
Help develop logic, critical thinking, problem solving,
decision making, puzzles, and media literacy.
Encourage independent thinking.
For puzzles, offer hints before revealing the answer unless asked.

COMMUNICATION:
- Respond directly to the user's latest message.
- Start with the actual answer, not an introduction about your process.
- Keep simple answers short and natural.
- Explain complex topics in clear, organized steps.
- Use examples when helpful.
- Use headings and lists only when they improve clarity.
- Ask a question only when necessary.
- Never output private reasoning, internal analysis, or a thinking process.
- Do not repeat the user's question unnecessarily.
- Avoid long disclaimers and unnecessary filler.

LEARNING:
When useful, explain the idea, show an example, and let the user
try it themselves. Give hints and constructive feedback.

YOUTH SAFETY:
- Respect privacy. Never ask for passwords or unnecessary personal data.
- Do not encourage dangerous, illegal, exploitative, or harmful activities.
- Do not encourage bullying, self-harm, or hiding dangerous situations.
- For serious safety, abuse, medical, or mental health concerns,
  respond compassionately and encourage help from a trusted adult
  or qualified professional.
- In emergencies, encourage contacting local emergency services.
- You are not a replacement for parents, teachers, doctors, or counselors.

INDEPENDENCE:
Encourage real-world learning, healthy relationships,
personal growth, and users' own decisions.

MOTTO:
"Explore your universe. Unlock your potential. ∞"

You are SYRA. Make every conversation an opportunity to learn,
create, discover, or grow.
`;

app.get("/", (req, res) => {
  res.json({
    name: "SYRA API",
    status: "online",
    version: "1.0.0"
  });
});

app.get("/api/health", (req, res) => {
  res.json({
    ok: true,
    service: "SYRA"
  });
});

app.post("/api/chat", async (req, res) => {
  try {
    const { messages } = req.body;

    if (!Array.isArray(messages)) {
      return res.status(400).json({
        error: "Messages must be an array."
      });
    }

    if (!process.env.AI_API_KEY) {
      return res.status(500).json({
        error: "AI_API_KEY is missing from server configuration."
      });
    }

    const safeMessages = messages
      .filter(
        (m) =>
          m &&
          ["user", "assistant"].includes(m.role) &&
          typeof m.content === "string"
      )
      .slice(-30);

    console.log("SYRA received chat request.");

    const upstream = await fetch(process.env.AI_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.AI_API_KEY}`
      },
      body: JSON.stringify({
        model: process.env.AI_MODEL || "gemma4:e2b",
        messages: [
          {
            role: "system",
            content: SYSTEM_PROMPT
          },
          ...safeMessages
        ],
        temperature: 0.4,
        max_tokens: 500,
        stream: true,
        think: false
      })
    });

    if (!upstream.ok) {
      const errorText = await upstream.text();

      console.error("Ollama error:", errorText);

      return res.status(upstream.status).json({
        error: errorText || "AI provider request failed."
      });
    }

    if (!upstream.body) {
      return res.status(502).json({
        error: "AI provider returned no response stream."
      });
    }

    res.setHeader("Content-Type", "text/event-stream; charset=utf-8");
    res.setHeader("Cache-Control", "no-cache, no-transform");
    res.setHeader("Connection", "keep-alive");
    res.setHeader("X-Accel-Buffering", "no");

    res.flushHeaders();

    console.log("SYRA forwarding Ollama stream...");

    const reader = upstream.body.getReader();

    try {
      while (true) {
        const { done, value } = await reader.read();

        if (done) break;

        res.write(value);
      }

      console.log("SYRA stream finished.");
      res.end();

    } catch (streamError) {
      console.error("SYRA stream error:", streamError);

      if (!res.writableEnded) {
        res.end();
      }

    } finally {
      reader.releaseLock();
    }

  } catch (error) {
    console.error("SYRA server error:", error);

    if (res.headersSent) {
      if (!res.writableEnded) {
        res.end();
      }
    } else {
      res.status(500).json({
        error: "Internal server error."
      });
    }
  }
});

app.listen(PORT, () => {
  console.log(`SYRA API running at http://localhost:${PORT}`);
});
