import React from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "../../components/ui/card";

export default function Features({ items = [], heading = "Features" }) {
  return (
    <section className="gradient-bg py-16">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold relative inline-block">
            {heading}
            <span className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-1/3 h-1 bg-primary rounded-full"></span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {items.map((it, idx) => (
            <Card
              key={idx}
              variant={idx % 3 === 1 ? "elevated" : "default"}
              className="group transition-all duration-300 hover:translate-y-[-5px]"
            >
              <CardHeader>
                <CardTitle className="text-xl group-hover:text-primary transition-colors duration-300">
                  {it.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-text-secondary">{it.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
