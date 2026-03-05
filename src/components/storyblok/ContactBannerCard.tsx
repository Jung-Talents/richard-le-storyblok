import { storyblokEditable } from "@storyblok/react";
import Link from "next/link";

interface ContactBannerCardStoryblok {
  title?: string;
  description?: string;
  buttonText?: string;
  buttonLink?: string;
}

interface ContactBannerCardProps {
  blok: ContactBannerCardStoryblok;
}

export default function ContactBannerCard({ blok }: ContactBannerCardProps) {
  const title = blok.title || "Start finding your home now!";
  const description = blok.description || "Let us help you find your perfect property";
  const buttonText = blok.buttonText || "Contact us";
  const buttonLink = blok.buttonLink || "/contact-us";

  return (
    <section
      {...storyblokEditable(blok as any)}
      className="py-16 md:py-24 bg-white"
    >
      <div className="container mx-auto px-4 text-center max-w-2xl">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
          {title}
        </h2>
        <p className="text-lg text-gray-600 mb-8">
          {description}
        </p>
        <Link
          href={buttonLink}
          className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
        >
          {buttonText}
        </Link>
      </div>
    </section>
  );
}
