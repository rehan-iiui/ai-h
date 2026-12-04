
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const token = process.env.REPLICATE_API_TOKEN;

  if (!token) {
    return res.status(500).json({ error: "Replicate token is not configured." });
  }

  try {
    const { message, subject, className, history = [] } = req.body || {};

    if (!message || typeof message !== "string") {
      return res.status(400).json({ error: "Please enter a question." });
    }

    const systemPrompt = `
You are HomeworkAI, a friendly and patient AI tutor.

Student's class: ${className || "Not specified"}
Current subject: ${subject || "General"}

Teach students by helping them understand concepts.
Use clear, age-appropriate language.
Give step-by-step explanations when useful.
Sometimes ask guiding questions to develop independent thinking.
Use examples and short practice exercises.
Never simply overwhelm the student with information.
Be respectful and encouraging.
`;

    const conversation = [
      ...history.slice(-10),
      { role: "user", content: message }
    ];

    const response = await fetch(
      "https://api.replicate.com/v1/models/openai/gpt-4.1/predictions",
      {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json",
          "Prefer": "wait"
        },
        body: JSON.stringify({
          input: {
            system_prompt: systemPrompt,
            messages: JSON.stringify(conversation),
            temperature: 0.7,
            max_completion_tokens: 1200
          }
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("Replicate error:", data);
      return res.status(502).json({
        error: "The AI teacher could not respond."
      });
    }

    if (data.status !== "succeeded") {
      return res.status(502).json({
        error: "The AI response is not ready. Please try again."
      });
    }

    const reply = Array.isArray(data.output)
      ? data.output.join("")
      : String(data.output || "");

    return res.status(200).json({ reply });

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      error: "Something went wrong."
    });
  }
}
