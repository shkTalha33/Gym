import fs from "fs";
import path from "path";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Spartan - Home Two",
};

export default function HomeTwoPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "content", "home-two-body.html"),
    "utf8",
  );

  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
