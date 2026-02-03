"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { masjidInfo } from "@/data/masjid";
import { contactInfo } from "@/data/contact";
import { galleryImages } from "@/data/gallery";

interface HeroProps {
  title?: string;
  subtitle?: string;
  showCTA?: boolean;
  showHadith?: boolean;
}

export default function Hero({
  title = "🕌 HELP US FINISH THE HOUSE OF ALLAH BEFORE RAMADAN 2026 🕌",
  subtitle = masjidInfo.slogan,
  showCTA = true,
  showHadith = true,
}: HeroProps) {
  // Use first 6 images for the carousel
  const carouselImages = galleryImages.slice(0, 6);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % carouselImages.length);
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(interval);
  }, [carouselImages.length]);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? carouselImages.length - 1 : prevIndex - 1
    );
  };

  const goToNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % carouselImages.length);
  };

  return (
    <section className="relative overflow-hidden px-4 py-20 sm:py-28 lg:py-36">
      {/* Image Carousel Background */}
      <div className="absolute inset-0">
        {carouselImages.map((img, index) => (
          <div
            key={img.id}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentIndex ? "opacity-100" : "opacity-0"
            }`}
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              className="object-cover"
              priority={index === 0}
            />
            {/* Dark overlay for better text readability */}
            <div className="absolute inset-0 bg-black/50" />
          </div>
        ))}
      </div>

      {/* Pattern overlay */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'0.05\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-40" />

      {/* Navigation Arrows */}
      <button
        onClick={goToPrevious}
        className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-white/20 p-2 text-white transition hover:bg-white/30 focus:outline-none focus:ring-2 focus:ring-white/50"
        aria-label="Previous image"
      >
        <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button
        onClick={goToNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-white/20 p-2 text-white transition hover:bg-white/30 focus:outline-none focus:ring-2 focus:ring-white/50"
        aria-label="Next image"
      >
        <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {carouselImages.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`h-2 rounded-full transition-all ${
              index === currentIndex ? "w-8 bg-white" : "w-2 bg-white/50"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative mx-auto max-w-4xl text-center">
        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        {showHadith && (
          <p className="mt-4 text-base italic text-emerald-100 sm:text-lg">
            {masjidInfo.hadith}
          </p>
        )}
        <p className="mt-3 text-lg text-emerald-100 sm:text-xl">{subtitle}</p>
        {showCTA && (
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/donations"
              className="rounded-xl bg-white px-6 py-3 text-base font-semibold text-emerald-800 shadow-lg transition hover:bg-emerald-50"
            >
              Donate Now
            </Link>
            <a
              href={`https://wa.me/${contactInfo.phone.replace(/\D/g, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border-2 border-white bg-transparent px-6 py-3 text-base font-semibold text-white transition hover:bg-white/10"
            >
              WhatsApp: {contactInfo.whatsapp}
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
