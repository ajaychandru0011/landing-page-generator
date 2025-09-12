"use client";

import React, { useState } from "react";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Button } from "../../components/ui/button";

/**
 * api: { endpoint: string }
 */
export default function LandingForm({
  api = { endpoint: "/api/leads" },
  successText = "Thanks!",
  heading = "Get in Touch",
  subheading = "Fill out the form below and we'll get back to you shortly.",
}) {
  const [status, setStatus] = useState("idle");

  async function onSubmit(e) {
    e.preventDefault();
    setStatus("loading");
    const form = Object.fromEntries(new FormData(e.target));

    try {
      const res = await fetch(api.endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(Object.entries(form))),
      });

      if (!res.ok) throw new Error("Network response not ok");
      setStatus("success");
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  }

  return (
    <section className="py-16 bg-surface-2">
      <div className="container mx-auto px-6">
        <div className="max-w-xl mx-auto text-center mb-10">
          <h2 className="text-3xl font-bold">{heading}</h2>
          <p className="mt-3 text-text-secondary">{subheading}</p>
        </div>

        <div className="max-w-lg mx-auto">
          <div className="section-card p-8">
            <form onSubmit={onSubmit}>
              <div className="mb-6">
                <Label htmlFor="name" required>
                  Name
                </Label>
                <Input
                  id="name"
                  name="name"
                  placeholder="Your name"
                  required
                  className="focus:border-primary"
                />
              </div>

              <div className="mb-6">
                <Label htmlFor="email" required>
                  Email
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  required
                  className="focus:border-primary"
                />
              </div>

              <div className="mb-8">
                <Label htmlFor="phone">Phone (optional)</Label>
                <Input
                  id="phone"
                  name="phone"
                  placeholder="Your phone number"
                  className="focus:border-primary"
                />
              </div>

              <div className="flex items-center justify-between">
                <Button type="submit" size="lg" disabled={status === "loading"}>
                  {status === "loading" ? "Sending…" : "Request Quote"}
                </Button>

                {status === "success" && (
                  <div className="bg-accent/10 text-accent px-3 py-2 rounded-md ml-4">
                    {successText}
                  </div>
                )}

                {status === "error" && (
                  <div className="bg-red-50 text-red-600 px-3 py-2 rounded-md ml-4">
                    Submission failed
                  </div>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
