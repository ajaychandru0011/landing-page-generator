import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const slug = searchParams.get("slug");

  if (!slug) {
    return NextResponse.json(
      { error: "Missing slug parameter" },
      { status: 400 }
    );
  }

  try {
    // Try to find the exact file first
    let filePath = path.join(process.cwd(), "landing-defs", `${slug}.json`);

    // If not found, try to find the file by matching slug in all files
    if (!fs.existsSync(filePath)) {
      const defsDir = path.join(process.cwd(), "landing-defs");
      if (fs.existsSync(defsDir)) {
        const files = fs
          .readdirSync(defsDir)
          .filter((file) => file.endsWith(".json"));

        // Find the first file with a matching slug
        for (const file of files) {
          const fileContent = fs.readFileSync(path.join(defsDir, file), "utf8");
          try {
            const data = JSON.parse(fileContent);
            if (data.slug === slug) {
              filePath = path.join(defsDir, file);
              break;
            }
          } catch (e) {
            console.error(`Error parsing ${file}:`, e);
          }
        }
      }
    }

    if (!fs.existsSync(filePath)) {
      return NextResponse.json(
        { error: `Landing definition for slug '${slug}' not found` },
        { status: 404 }
      );
    }

    const fileContents = fs.readFileSync(filePath, "utf8");
    const landingDef = JSON.parse(fileContents);

    return NextResponse.json(landingDef);
  } catch (error) {
    console.error(`Error loading landing definition for slug: ${slug}`, error);
    return NextResponse.json(
      { error: "Failed to load landing definition" },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  // This is just a placeholder for future functionality
  // In a real implementation, you would need proper authentication and validation
  return NextResponse.json(
    { error: "Saving landing definitions is not implemented yet" },
    { status: 501 }
  );
}
