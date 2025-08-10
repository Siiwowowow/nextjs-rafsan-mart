'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import headphone from '../assests/md_controller_image.png';
import jbl from '../assests/jbl_soundbox_image.png';
import headphone2 from '../assests/bose_headphone_image.png';

const slides = [
  {
    id: 1,
    title: 'Experience Pure Sound –',
    subtitle: 'Your Perfect Headphones Awaits!',
    description: 'Limited Time Offer 30% Off',
    image: headphone,
  },
  {
    id: 2,
    title: 'Crystal Clear Audio –',
    subtitle: 'Discover True Wireless Freedom!',
    description: 'Summer Sale 25% Off',
    image: jbl,
  },
  {
    id: 3,
    title: 'Feel Every Beat –',
    subtitle: 'Premium Bass Headphones Now',
    description: 'Exclusive Deal 40% Off',
    image: headphone2,
  },
];

export default function PromoSlider() {
  const [current, setCurrent] = useState(0);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  if (!isClient) {
    // Return a static version for SSR
    return (
      <div className="relative overflow-hidden w-full mt-5 max-w-7xl mx-auto">
        <section className="min-w-full bg-[#EAF0F9] rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-xl">
            <p className="text-sm text-orange-600 font-semibold mb-2">
              {slides[0].description}
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 leading-tight mb-4">
              {slides[0].title}<br />
              {slides[0].subtitle}
            </h2>
            <div className="flex items-center gap-6">
              <button className="bg-orange-500 text-white font-medium px-6 py-3 rounded-full hover:bg-orange-600 transition">
                Buy now
              </button>
              <a href="#" className="text-gray-800 font-medium flex items-center gap-1 hover:underline">
                Find more <span>→</span>
              </a>
            </div>
          </div>
          <div className="w-full md:w-auto">
            <Image
              src={slides[0].image}
              alt={slides[0].title}
              width={400}
              height={400}
              className="object-contain"
            />
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden w-full mt-5 max-w-7xl mx-auto">
      <div
        className="flex transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {slides.map((slide, index) => (
          <section
            key={slide.id}
            className="min-w-full bg-[#EAF0F9] rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8"
          >
            <div className="max-w-xl">
              <p className="text-sm text-orange-600 font-semibold mb-2">
                {slide.description}
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 leading-tight mb-4">
                {slide.title}<br />
                {slide.subtitle}
              </h2>
              <div className="flex items-center gap-6">
                <button className="bg-orange-500 text-white font-medium px-6 py-3 rounded-full hover:bg-orange-600 transition">
                  Buy now
                </button>
                <a href="#" className="text-gray-800 font-medium flex items-center gap-1 hover:underline">
                  Find more <span>→</span>
                </a>
              </div>
            </div>
            <div className="w-full md:w-auto">
              <Image
                src={slide.image}
                alt={slide.title}
                width={400}
                height={400}
                className="object-contain"
              />
            </div>
          </section>
        ))}
      </div>
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2 z-10">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrent(idx)}
            className={`w-3 h-3 rounded-full transition-all ${
              current === idx ? 'bg-orange-500' : 'bg-gray-400'
            }`}
          />
        ))}
      </div>
    </div>
  );
}