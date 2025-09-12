import React from "react";
import { Card } from "../../components/ui/card";

export default function Testimonials({ heading, testimonials = [] }) {
  return (
    <section className="py-16 gradient-bg">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold relative inline-block">
            {heading}
            <span className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-1/3 h-1 bg-primary rounded-full"></span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              variant="elevated"
              className="relative p-6 hover:shadow-lg transition-shadow"
            >
              {/* Quotation mark */}
              <div className="absolute -top-4 -left-2 text-6xl text-primary/10 font-serif">
                &ldquo;
              </div>

              <div className="relative z-10">
                <p className="text-text-primary italic mb-6">
                  {testimonial.quote}
                </p>

                <div className="flex items-center">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold">
                    {testimonial.author.charAt(0)}
                  </div>

                  <div className="ml-4">
                    <p className="font-semibold text-text-primary">
                      {testimonial.author}
                    </p>
                    <p className="text-sm text-text-secondary">
                      {testimonial.role}, {testimonial.company}
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
