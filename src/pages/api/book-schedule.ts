import { NextApiRequest, NextApiResponse } from "next";

const rateLimit = new Map(); // Store request counts and timestamps in memory

// async function verifyReCAPTCHA(token: string): Promise<boolean> {
//   const secretKey = process.env.RECAPTCHA_SECRET_KEY;
//   const verificationUrl = `https://www.google.com/recaptcha/api/siteverify?secret=${secretKey}&response=${token}`;

//   const response = await fetch(verificationUrl, { method: "POST" });
//   const data = await response.json();

//   return data.success && data.score > 0.5 ? true : false;
// }

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== "POST") {
    res.setHeader("Allow", ["POST"]);
    return res.status(405).end(`Method ${req.method} Not Allowed`);
  }

  // Extract IP address for rate-limiting
  const ip = req.headers["x-forwarded-for"] || req.socket.remoteAddress;

  if (!ip) {
    return res.status(400).json({ message: "Unable to determine IP address." });
  }

  // Rate-limiting logic
  const currentTime = Date.now();
  const limit = 5; // Max requests
  const timeWindow = 60 * 1000; // 1 minute in milliseconds

  if (rateLimit.has(ip)) {
    const { count, lastRequestTime } = rateLimit.get(ip);

    // If within the time window
    if (currentTime - lastRequestTime < timeWindow) {
      if (count >= limit) {
        return res
          .status(429)
          .json({ message: "Too many requests. Try again later." });
      }

      // Update count
      rateLimit.set(ip, { count: count + 1, lastRequestTime: currentTime });
    } else {
      // Reset count if outside the time window
      rateLimit.set(ip, { count: 1, lastRequestTime: currentTime });
    }
  } else {
    // First request from this IP
    rateLimit.set(ip, { count: 1, lastRequestTime: currentTime });
  }

  try {
    const { eventSchema } = req.body;

    // if (!recaptchaToken) {
    //   return res.status(400).json({ message: "reCAPTCHA token is missing." });
    // }

    // const isHuman = await verifyReCAPTCHA(recaptchaToken);

    // if (!isHuman) {
    //   return res
    //     .status(400)
    //     .json({ message: "Failed reCAPTCHA verification." });
    // }

    const endpoint = process.env.NEXT_PUBLIC_USER_CALENDAR_ENDPOINT;

    if (!endpoint) {
      return res.status(500).json({ message: "Internal server error" });
    }

    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(eventSchema),
    });

    if (response.ok) {
      return res
        .status(200)
        .json({ message: "Schedule data processed successfully." });
    } else {
      return res
        .status(500)
        .json({ message: "Error processing schedule data." });
    }
  } catch (err) {
    return res.status(500).json({ message: "Error processing schedule data." });
  }
}
