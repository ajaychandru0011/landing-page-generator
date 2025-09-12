import React from "react";
import { Card, CardContent } from "../../components/ui/card";
import { Button } from "../../components/ui/button";

/**
 * Props:
 *  heading, subheading, backgroundImage, cta { text, href }
 */
export default function Hero({
  heading,
  subheading,
  backgroundImage,
  cta = {},
}) {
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
              {cta?.text && (
                <div className="mt-8">
                  <Button size="lg" asChild>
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
