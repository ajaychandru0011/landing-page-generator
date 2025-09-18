import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function GET() {
  try {
    // Path to the landing definitions folder
    const landingDefsDir = path.join(process.cwd(), "landing-defs");
    let pages = [];

    if (fs.existsSync(landingDefsDir)) {
      const files = fs.readdirSync(landingDefsDir);

      pages = files
        .filter((file) => file.endsWith(".json"))
        .map((file) => {
          try {
            const filePath = path.join(landingDefsDir, file);
            const fileContents = fs.readFileSync(filePath, "utf8");
            const landingDef = JSON.parse(fileContents);

            return {
              slug: landingDef.slug,
              title: landingDef.title,
              description:
                landingDef.meta?.description ||
                `Landing page for ${landingDef.title}`,
              sourceFile: file,
            };
          } catch (error) {
            console.error(`Error parsing ${file}:`, error);
            return null;
          }
        })
        .filter(Boolean); // Remove any null entries from parse errors
    }

    return NextResponse.json({ pages });
  } catch (error) {
    console.error("Error listing landing definitions:", error);
    return NextResponse.json(
      { error: "Failed to list landing definitions" },
      { status: 500 }
    );
  }
}
