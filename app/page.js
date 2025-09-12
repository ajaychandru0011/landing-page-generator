import Link from "next/link";
import ThemeToggle from "./components/Theme/ThemeToggle";

export default function Home() {
  return (
    <main className="container mx-auto px-6 py-16">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold landing-heading">
            Multi Landing Pages — Starter
          </h1>
          <p className="mt-4">
            Generate landing pages from JSON definition files in the
            landing-defs directory.
          </p>
        </div>
        <ThemeToggle />
      </div>

      <div className="p-6 border rounded-lg mb-8">
        <h2 className="text-xl font-semibold mb-4">Getting Started</h2>
        <ul className="list-disc list-inside space-y-2">
          <li>
            Add JSON definition files to the <code>landing-defs</code> directory
          </li>
          <li>
            Each definition must include a unique <code>slug</code>
          </li>
          <li>
            Landing pages are automatically generated from these definitions
          </li>
          <li>
            Available at <code>/landing/[slug]</code> where slug matches the
            JSON definition
          </li>
        </ul>

        <div className="mt-6">
          <Link
            href="/landing"
            className="inline-flex items-center justify-center rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            View All Landing Pages
          </Link>
        </div>
      </div>

      <div>
        <h2 className="text-xl font-semibold mb-4">Sample Landing Page</h2>
        <div className="p-6 border rounded-lg">
          <h3 className="font-medium">Wedding Venue Landing</h3>
          <p className="text-sm text-gray-600 mt-2">
            Wedding venue landing page example
          </p>
          <div className="mt-4">
            <Link
              href="/landing/wedding-venue-mumbai"
              className="text-blue-600 hover:underline"
            >
              View Wedding Venue Landing →
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
