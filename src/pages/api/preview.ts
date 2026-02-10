import { NextApiRequest, NextApiResponse } from "next";

export default function preview(req: NextApiRequest, res: NextApiResponse) {
  const { slug = "/" } = req.query;

  console.log("\n========== PREVIEW ENDPOINT ==========");
  console.log("Called with slug:", slug);
  console.log("Query params:", Object.keys(req.query));
  console.log("====================================\n");

  // Set preview mode - this allows fetching draft content
  res.setPreviewData({});

  // Redirect to the page
  const redirectUrl = typeof slug === "string" ? `/${slug}` : "/";
  console.log("Redirecting to:", redirectUrl);
  
  res.redirect(307, redirectUrl);
}
