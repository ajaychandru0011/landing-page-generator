"use client";

import React, { useState, useEffect } from "react";
import { Card, CardContent } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";

/**
 * Hero component with search bar for app search functionality
 * Props:
 *  heading, subheading, backgroundImage, searchPlaceholder, searchApi, cta { text, href }
 */
export default function HeroSearch({
  heading,
  subheading,
  backgroundImage,
  searchPlaceholder = "Search for an app...",
  searchApi = "/api/app-search",
  cta = {},
}) {
  const [query, setQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [searchResults, setSearchResults] = useState([]);
  const [showResults, setShowResults] = useState(false);

  const bgStyle = backgroundImage
    ? { backgroundImage: `url(${backgroundImage})` }
    : {
        background: `linear-gradient(135deg, rgb(var(--color-primary-light)/0.1) 0%, rgb(var(--color-primary)/0.2) 100%)`,
      };

  const overlayStyle = backgroundImage
    ? {
        backgroundImage: `linear-gradient(to right, rgba(var(--color-primary)/0.9), rgba(var(--color-primary)/0.1))`,
      }
    : null;

  // Handle search submission
  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    setIsSearching(true);
    setShowResults(true);

    try {
      const response = await fetch(
        `${searchApi}?q=${encodeURIComponent(query)}`
      );

      if (!response.ok) {
        throw new Error("Search failed");
      }

      const data = await response.json();
      setSearchResults(data.results || []);
    } catch (error) {
      console.error("Search error:", error);
      setSearchResults([]);
    } finally {
      setIsSearching(false);
    }
  };

  // Close search results when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        !e.target.closest(".search-container") &&
        !e.target.closest(".search-results")
      ) {
        setShowResults(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <section className="w-full">
      <div
        className="relative w-full h-[520px] bg-cover bg-center flex items-center overflow-hidden"
        style={bgStyle}
      >
        {backgroundImage && (
          <div
            className="absolute inset-0 opacity-80"
            style={overlayStyle}
          ></div>
        )}

        <div className="container mx-auto px-6 relative z-10">
          <Card variant="elevated" className="max-w-3xl backdrop-blur-sm">
            <CardContent className="p-8">
              <h1 className="landing-heading">{heading}</h1>
              {subheading && <p className="landing-subheading">{subheading}</p>}

              {/* Search Form */}
              <div className="mt-8 relative search-container">
                <form onSubmit={handleSearch} className="flex gap-2">
                  <div className="flex-1">
                    <Label htmlFor="app-search" className="sr-only">
                      Search for apps
                    </Label>
                    <Input
                      id="app-search"
                      type="text"
                      placeholder={searchPlaceholder}
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      className="w-full"
                    />
                  </div>
                  <Button type="submit" disabled={isSearching}>
                    {isSearching ? "Searching..." : "Search"}
                  </Button>
                </form>

                {/* Search Results Dropdown */}
                {showResults && (
                  <div className="absolute left-0 right-0 top-full mt-1 bg-surface-1 border border-surface-3 rounded-md shadow-medium max-h-60 overflow-y-auto z-20 search-results">
                    {isSearching ? (
                      <div className="p-4 text-center text-text-secondary">
                        Searching...
                      </div>
                    ) : searchResults.length > 0 ? (
                      <div>
                        {searchResults.map((app, index) => (
                          <div
                            key={app.id || index}
                            className="p-3 border-b border-surface-3 last:border-0 hover:bg-surface-2 flex items-center gap-3 cursor-pointer"
                            onClick={() => window.open(app.url, "_blank")}
                          >
                            {app.icon && (
                              <img
                                src={app.icon}
                                alt={app.name}
                                className="w-10 h-10 rounded-lg"
                              />
                            )}
                            <div>
                              <h3 className="font-medium text-text-primary">
                                {app.name}
                              </h3>
                              <p className="text-sm text-text-secondary truncate">
                                {app.developer}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="p-4 text-center text-text-secondary">
                        {query.trim() ? "No results found" : "Type to search"}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {cta?.text && (
                <div className="mt-8">
                  <Button size="lg" variant="secondary" asChild>
                    <a href={cta.href || "#"}>{cta.text}</a>
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-surface-1 to-transparent"></div>
      </div>
    </section>
  );
}
