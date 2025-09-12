import React from "react";
import { Card } from "../../components/ui/card";

export default function ProcessSteps({ heading, steps = [] }) {
  return (
    <section className="py-16 bg-surface-2">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold relative inline-block">
            {heading}
            <span className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-1/3 h-1 bg-primary rounded-full"></span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <Card
              key={index}
              className="relative group hover:-translate-y-2 transition-transform duration-300"
            >
              {/* Number indicator */}
              <div className="absolute -top-4 -left-4 w-12 h-12 rounded-full flex items-center justify-center text-white font-bold bg-primary shadow-lg group-hover:scale-110 transition-transform duration-300">
                {index + 1}
              </div>

              <div className="p-6 pt-8">
                <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors duration-300">
                  {step.title}
                </h3>
                <p className="text-text-secondary">{step.description}</p>
              </div>

              {/* Connection line except for the last item */}
              {index < steps.length - 1 && (index + 1) % 3 !== 0 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-primary/50"></div>
              )}

              {/* Connection line for rows */}
              {index < steps.length - 3 && (
                <div className="hidden lg:block absolute left-1/2 -bottom-4 h-8 w-0.5 bg-primary/50"></div>
              )}
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
