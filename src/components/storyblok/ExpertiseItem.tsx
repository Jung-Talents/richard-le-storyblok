import type { ExpertiseItemBlockStoryblok } from "@/types/storyblok";
import { storyblokEditable } from "@storyblok/react";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";

interface ExpertiseItemProps {
  blok: ExpertiseItemBlockStoryblok;
}

export default function ExpertiseItem({ blok }: ExpertiseItemProps) {
  const { language } = useLanguage();
  
  // Get language-specific text
  const title = language === 'VI' ? blok.title_vi : blok.title_en;
  const detail = language === 'VI' ? blok.detail_vi : blok.detail_en;

  const imageUrl =
    typeof blok.image === "string" ? blok.image : blok.image?.filename;

  // Match original AgentExpertiseCard styling from src/components/AgentExpertiseCard.tsx
  return (
    <div
      {...storyblokEditable(blok as any)}
      className="relative flex flex-col min-h-[260px] bg-252525 select-none"
    >
      {imageUrl && (
        <Image
          src={imageUrl}
          alt={title}
          fill
          className="w-full h-full object-cover"
        />
      )}
      {/* Text overlay at bottom - matching original design */}
      <div className="absolute bottom-8 px-3">
        <p className="text-h6 text-white mb-2">{title}</p>
        <p className="text-body text-BFBFBF">{detail}</p>
      </div>
    </div>
  );
}