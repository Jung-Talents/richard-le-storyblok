import { NextApiRequest, NextApiResponse } from "next";

export default function exitPreview(_: NextApiRequest, res: NextApiResponse) {
  res.clearPreviewData();
  res.redirect("/");
}
