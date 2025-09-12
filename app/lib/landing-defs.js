import fs from "fs";
import path from "path";

// Path to the landing definitions folder
const DEFS_DIR = path.join(process.cwd(), "landing-defs");

/**
 * Get all landing page definitions
 * @returns {Array<Object>} Array of landing page definition objects
 */
export function getAllLandingDefs() {
  // Ensure directory exists
  if (!fs.existsSync(DEFS_DIR)) {
    console.warn("Landing defs directory not found");
    return [];
  }

  const fileNames = fs.readdirSync(DEFS_DIR);

  return fileNames
    .filter((fileName) => fileName.endsWith(".json"))
    .map((fileName) => {
      // Read and parse the JSON file
      const filePath = path.join(DEFS_DIR, fileName);
      const fileContents = fs.readFileSync(filePath, "utf8");
      const data = JSON.parse(fileContents);

      // Add the source file name for reference
      return {
        ...data,
        sourceFile: fileName,
      };
    });
}

/**
 * Get a specific landing page definition by slug
 * @param {string} slug - The slug of the landing page
 * @returns {Object|null} The landing page definition or null if not found
 */
export function getLandingDefBySlug(slug) {
  const allDefs = getAllLandingDefs();
  return allDefs.find((def) => def.slug === slug) || null;
}

/**
 * Get list of all available landing page slugs
 * @returns {Array<string>} Array of landing page slugs
 */
export function getAllLandingSlugs() {
  const allDefs = getAllLandingDefs();
  return allDefs.map((def) => def.slug);
}
