export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Method not allowed"
    });
  }

  const token = process.env.REPLICATE_API_TOKEN;

  if (!token) {
    return res.status(500).json({
      error: "Replicate token is missing."
    });
  }

  try {
    const { text } = req.body || {};

    if (!text || typeof text !== "string") {
      return res.status(400).json({
        error: "No text provided."
      });
    }

    const response = await fetch(
      "https://api.replicate.com/v1/predictions",
      {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json",
          "Prefer": "wait=60"
        },
        body: JSON.stringify({
          version: "f559560eb822dc509045f3921a1921234918b91739db4bf3daab2169b71c7a13",
          input: {
            text: text.slice(0, 3000),
            voice: "af_nicole",
            speed: 1
          }
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("Kokoro error:", data);
      return res.status(502).json({
        error: "Voice generation failed."
      });
    }

    if (data.status !== "succeeded" || !data.output) {
      return res.status(502).json({
        error: "Voice generation is not ready. Please try again."
      });
    }

    return res.status(200).json({
      audioUrl: data.output
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      error: "Something went wrong generating the voice."
    });
  }
}
