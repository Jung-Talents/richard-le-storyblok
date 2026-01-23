import { ReceivedSchedule } from "@/interfaces/schedule-list";
import { NextApiRequest, NextApiResponse } from "next";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== "GET") {
    // Handle GET request
    res.setHeader("Allow", ["GET"]);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }

  try {
    const endpoint = process.env.NEXT_PUBLIC_USER_CALENDAR_ENDPOINT;

    if (!endpoint) {
      return res.status(500).json({ message: "Internal server error" });
    }

    const response = await fetch(endpoint);
    const result = await response.json();
    const schedule: ReceivedSchedule[] = result.value;

    const processedSchedule = schedule.map((item) => {
      // Parse the input time as UTC explicitly
      const startUTC = new Date(item.start.dateTime + "Z"); // Add 'Z' to ensure it's treated as UTC
      const endUTC = new Date(item.end.dateTime + "Z");

      // Options for Australian Eastern Daylight Time (AEDT)
      const options: Intl.DateTimeFormatOptions = {
        timeZone: "Australia/Sydney",
        weekday: "short", // Literal "short"
        year: "numeric",
        month: "short", // Literal "short"
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        timeZoneName: "shortOffset",
      };

      const formatter = new Intl.DateTimeFormat("en-AU", options);

      return {
        start: formatter.format(startUTC), // Correctly converted start time
        end: formatter.format(endUTC), // Correctly converted end time
      };
    });

    res.status(200).json(processedSchedule);
  } catch (err) {
    res.status(500).json({ message: "Error processing schedule data." });
  }
}
