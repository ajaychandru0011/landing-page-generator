import React from "react";
import { Button } from "../../components/ui/button";

export default function CTA({ heading = "", paragraph = "", cta = {} }) {
  return (
    <section className="py-20">
      <div
        className="container mx-auto px-6 rounded-2xl overflow-hidden relative"
        style={{
          background: `linear-gradient(135deg, rgb(var(--color-primary)/0.9) 0%, rgb(var(--color-primary-dark)/0.95) 100%)`,
        }}
      >
        <div className="absolute top-0 right-0 opacity-10">
          <svg
            width="400"
            height="400"
            viewBox="0 0 200 200"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fill="#FFFFFF"
              d="M41.3,-69.5C53.6,-63.5,63.5,-51.8,71,-38C78.5,-24.2,83.6,-8.1,81.8,6.8C80,21.8,71.3,35.6,60.3,45.9C49.3,56.1,36,62.8,21.9,67.2C7.8,71.5,-7.1,73.6,-20.3,69.7C-33.5,65.8,-45,56,-54,44.2C-63,32.4,-69.5,18.7,-71.1,4.1C-72.7,-10.4,-69.5,-25.7,-61.7,-37.4C-54,-49,-41.8,-56.9,-29.4,-62.6C-16.9,-68.3,-4.2,-71.8,8.8,-72.6C21.7,-73.5,29.1,-75.6,41.3,-69.5Z"
              transform="translate(100 100)"
            />
          </svg>
        </div>

        <div className="py-16 px-6 md:px-12 relative z-10 text-center max-w-3xl mx-auto">
          {heading && (
            <h3 className="text-3xl md:text-4xl font-bold text-white">
              {heading}
            </h3>
          )}

          {paragraph && (
            <p className="mt-4 text-white/90 text-lg md:text-xl">{paragraph}</p>
          )}

          {cta?.text && (
            <div className="mt-10">
              <Button
                variant="secondary"
                size="lg"
                className="px-8 py-6 text-base font-medium shadow-lg hover:shadow-xl transition-all"
                asChild
              >
                <a href={cta.href || "#"}>{cta.text}</a>
              </Button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
