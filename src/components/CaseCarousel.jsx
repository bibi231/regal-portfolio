import React, { useState } from "react";
import cases from "../data/cases.json";

export default function CaseCarousel() {
  const [current, setCurrent] = useState(0);
  const length = cases.length;

  const nextSlide = () => setCurrent(current === length - 1 ? 0 : current + 1);
  const prevSlide = () => setCurrent(current === 0 ? length - 1 : current - 1);

  return (
    <div className="relative w-full max-w-4xl mx-auto py-16">
      <h2 className="text-4xl font-bold text-center mb-10">Notable Cases</h2>
      <div className="relative overflow-hidden rounded shadow-lg">
        {cases.map((c, index) => (
          <div
            key={index}
            className={`absolute top-0 left-0 w-full transition-opacity duration-700 ${
              index === current ? "opacity-100 z-10" : "opacity-0"
            }`}
          >
            <div className="p-8 bg-white text-gray-900">
              <h3 className="text-2xl font-semibold mb-2">{c.title}</h3>
              <p>{c.description}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="flex justify-center mt-6 gap-4">
        <button onClick={prevSlide} className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-800">
          Prev
        </button>
        <button onClick={nextSlide} className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-800">
          Next
        </button>
      </div>
    </div>
  );
}
