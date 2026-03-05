import { NextApiRequest, NextApiResponse } from "next";

export default function preview(req: NextApiRequest, res: NextApiResponse) {
  const { slug = "home" } = req.query;

  console.log("\n========== PREVIEW ENDPOINT ==========");
  console.log("Storyblok story slug:", slug);
  console.log("Query params:", Object.keys(req.query));
  console.log("====================================\n");

  // Set preview mode cookie - allows fetching draft content from Storyblok
  // Include the slug in preview data so the page knows which story to load
  res.setPreviewData({
    slug: typeof slug === "string" ? slug : "home",
  });

  // Always redirect to /home page (which exists and handles both EN/VI stories)
  // The page will determine which story to load based on the slug
  // Story mapping:
  //  "home" → English version
  //  "home-vi" → Vietnamese version
  const redirectUrl = "/home";
  console.log("Redirecting to:", redirectUrl);
  
  res.redirect(307, redirectUrl);
}
