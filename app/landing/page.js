import Link from "next/link";
import ThemeToggle from "../components/Theme/ThemeToggle";
import fs from "fs";
import path from "path";

export const metadata = {
  title: "Available Landing Pages",
  description: "View all generated landing pages",
};

export default function LandingIndexPage() {
  // Dynamically load all landing pages from the landing-defs directory
  const landingDefsDir = path.join(process.cwd(), "landing-defs");
  let pages = [];

  try {
    if (fs.existsSync(landingDefsDir)) {
      const files = fs.readdirSync(landingDefsDir);

      pages = files
        .filter((file) => file.endsWith(".json"))
        .map((file) => {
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
        });
    }
  } catch (error) {
    console.error("Error loading landing pages:", error);
  }

  return (
    <div className="container mx-auto px-6 py-16">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Available Landing Pages</h1>
        <ThemeToggle />
      </div>

      <div className="mb-6">
        <Link href="/" className="text-primary hover:underline">
          ← Back to Home
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {pages.map((page) => (
          <div
            key={page.slug}
            className="border rounded-lg p-6 hover:shadow-lg transition-shadow"
          >
            <h2 className="font-semibold text-xl">{page.title}</h2>
            <p className="text-sm text-gray-600 my-2">{page.description}</p>
            <p className="text-xs text-gray-500 mb-4">
              Source: {page.sourceFile}
            </p>
            <Link
              href={`/landing/${page.slug}`}
              className="text-primary hover:underline"
            >
              View Landing Page →
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
