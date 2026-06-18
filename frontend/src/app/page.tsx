"use client";

import { useState } from "react";
import axios from "axios";

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [response, setResponse] = useState("");

  async function generate() {
    const res = await axios.post(
      "http://localhost:8000/generate",
      {
        prompt,
      }
    );

    setResponse(
      JSON.stringify(res.data, null, 2)
    );
  }

  return (
    <main className="p-10">
      <input
        className="border p-2"
        value={prompt}
        onChange={(e) =>
          setPrompt(e.target.value)
        }
      />

      <button
        onClick={generate}
        className="ml-2 border p-2"
      >
        Generate
      </button>

      <pre>{response}</pre>
    </main>
  );
}