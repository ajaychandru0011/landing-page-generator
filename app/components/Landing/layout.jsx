import React from "react";

/**
 * Layout wrapper for landing pages
 * Provides consistent container and spacing
 */
export default function LandingLayout({ children }) {
  return (
    <div className="landing-page-wrapper">
      {children}

      <footer className="bg-gray-50 py-8 border-t mt-16">
        <div className="container mx-auto px-6 text-center text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} Landing Page Generator. All rights
          reserved.
        </div>
      </footer>
    </div>
  );
}
