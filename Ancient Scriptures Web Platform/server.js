// Local backend for the Scriptura Guide chat widget.
//
// This runs as its OWN process, separate from `npm run dev` (which only
// serves the frontend). Vite's dev server proxies /api requests to this
// server (see the vite.config.ts change in the setup notes).
//
// SETUP:
//   1. npm install express cors dotenv
//   2. Create a file named .env in the project root (same folder as
//      package.json) containing:
//        ANTHROPIC_API_KEY=your_real_key_from_console.anthropic.com
//   3. Add "server": "node server.js" to the "scripts" section of
//      package.json
//   4. Run it in its own terminal: npm run server
//      (keep this running alongside `npm run dev` in a second terminal)

import express from "express"
import cors from "cors"
import "dotenv/config"

const app = express()
app.use(cors())
app.use(express.json())

const PORT = process.env.PORT || 3001

app.post("/api/chat", async (req, res) => {
  const apiKey = process.env.ANTHROPIC_API_KEY

  if (!apiKey) {
    res.status(500).json({
      error: "ANTHROPIC_API_KEY is not set. Add it to a .env file in the project root, then restart this server.",
    })
    return
  }

  const { system, messages } = req.body ?? {}

  if (!messages || !Array.isArray(messages) || messages.length === 0) {
    res.status(400).json({ error: "messages array is required" })
    return
  }

  try {
    const anthropicRes = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-6",
        max_tokens: 700,
        system: system || undefined,
        messages,
      }),
    })

    if (!anthropicRes.ok) {
      const errText = await anthropicRes.text()
      res.status(anthropicRes.status).json({ error: `Anthropic API error: ${errText}` })
      return
    }

    const data = await anthropicRes.json()
    const reply =
      (data.content ?? [])
        .map((block) => (block.type === "text" ? block.text : ""))
        .filter(Boolean)
        .join("\n") || "I couldn't generate a response just now."

    res.json({ reply })
  } catch (err) {
    res.status(500).json({ error: "Failed to reach Anthropic API" })
  }
})

app.listen(PORT, () => {
  console.log(`Scriptura chat server running at http://localhost:${PORT}`)
})