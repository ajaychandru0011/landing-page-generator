import { notFound } from "next/navigation";
import LandingRenderer from "../../components/Landing/Factory";
import Link from "next/link";
import fs from "fs";
import path from "path";
import ThemeToggle from "../../components/Theme/ThemeToggle";

// Generate static params for all landing pages
export async function generateStaticParams() {
  return [{ slug: "wedding-venue-mumbai" }, { slug: "aso-agency" }];
}

export async function generateMetadata({ params }) {
  const { slug } = params;

  // Try to load the metadata from the landing definition file
  try {
    const filePath = path.join(process.cwd(), "landing-defs", `${slug}.json`);

    if (fs.existsSync(filePath)) {
      const fileContents = fs.readFileSync(filePath, "utf8");
      const landingDef = JSON.parse(fileContents);

      if (landingDef.meta) {
        return {
          title: landingDef.meta.title || landingDef.title,
          description: landingDef.meta.description,
        };
      }

      return {
        title: landingDef.title,
      };
    }
  } catch (error) {
    console.error(`Error loading metadata for slug: ${slug}`, error);
  }

  // Fallback metadata
  return {
    title: "Landing Page",
  };
}

export default function LandingPage({ params }) {
  const { slug } = params;

  // Load the landing definition based on slug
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
      notFound();
    }

    const fileContents = fs.readFileSync(filePath, "utf8");
    const landingDef = JSON.parse(fileContents);

    const { layout, components, apis, customComponents, title } = landingDef;

    return (
      <div className="landing-page">
        <header className="bg-surface-1 py-4 border-b border-surface-3 sticky top-0 z-10 backdrop-blur-sm">
          <div className="container mx-auto px-6 flex justify-between items-center">
            <h1 className="text-xl font-semibold text-text-primary">{title}</h1>
            <div className="flex items-center gap-6">
              <ThemeToggle />
              <Link
                href="/landing"
                className="text-sm text-text-secondary hover:text-primary transition-colors"
              >
                ← Back to All Pages
              </Link>
            </div>
          </div>
        </header>

        <LandingRenderer
          layout={layout}
          components={components}
          apis={apis}
          customComponents={customComponents || {}}
        />

        <footer className="bg-surface-2 py-8 border-t border-surface-3 mt-16">
          <div className="container mx-auto px-6 text-center text-text-tertiary text-sm">
            &copy; {new Date().getFullYear()} Landing Page Generator. All rights
            reserved.
          </div>
        </footer>
      </div>
    );
  } catch (error) {
    console.error(`Error rendering landing page for slug: ${slug}`, error);
    notFound();
  }
}
