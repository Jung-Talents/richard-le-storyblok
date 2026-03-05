import Image from "next/image";
import Link from "next/link";
import Logo from "public/icon/logo-navbar.svg";
import { storyblokEditable } from "@storyblok/react";
import type { ContentBannerStoryblok } from "@/types/storyblok";
import { useLanguage } from "@/context/LanguageContext";

interface ContentBannerCardProps {
  blok: ContentBannerStoryblok;
}

export default function ContentBannerCard({ blok }: ContentBannerCardProps) {
  const { language } = useLanguage();

  // Get language-specific text
  const title = language === 'VI' ? blok.title_vi : blok.title_en;
  const buttonText = language === 'VI' ? blok.buttonText_vi : blok.buttonText_en;

  // Get background image URL from Storyblok
  const backgroundImageUrl = blok.backgroundImage
    ? typeof blok.backgroundImage === 'string'
      ? blok.backgroundImage
      : (blok.backgroundImage as any).filename
    : '/images/content-banner/content-banner.png';

  return (
    <section
      {...storyblokEditable(blok as any)}
      className="md:p-[60px] border-primary bg-EAEFF4"
    >
      {/* content & bg images */}
      <div
        className="py-[60px] lg:pl-40 md:pl-16 pl-8 bg-no-repeat bg-[60%_50%] bg-cover w-full"
        style={{
          backgroundImage: `url(${backgroundImageUrl})`,
        }}
      >
        {/* content wrapper */}
        <div className="w-fit space-y-6">
          <Link
            href={blok.logoLink || "/contact-us"}
            className="w-fit"
            rel="noopener noreferrer"
            aria-label="Contact us"
          >
            <Image
              src={Logo}
              width={65}
              height={65}
              alt="Richard property advisor logo"
              className="w-16"
              priority={true}
            />
          </Link>
          <p className="text-h4 mbl:max-w-[284px] max-w-[250px] select-none">
            {title || "Start finding your perfect home now!"}
          </p>
          {/* Contact Us Button */}
          <div>
            <Link
              href={blok.buttonLink || "/contact-us"}
              rel="noopener noreferrer"
              aria-label={buttonText || "Contact us"}
              className="bg-secondary hover:bg-BC930E py-2 px-6 rounded-full text-white text-body-medium"
            >
              {buttonText || "Contact us"}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
