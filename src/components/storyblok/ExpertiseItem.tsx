import type { ExpertiseItemBlockStoryblok } from "@/types/storyblok";
import { storyblokEditable } from "@storyblok/react";
import Image from "next/image";

interface ExpertiseItemProps {
  blok: ExpertiseItemBlockStoryblok;
}

export default function ExpertiseItem({ blok }: ExpertiseItemProps) {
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
          alt={blok.title}
          fill
          className="w-full h-full object-cover"
        />
      )}
      {/* Text overlay at bottom - matching original design */}
      <div className="absolute bottom-8 px-3">
        <p className="text-h6 text-white mb-2">{blok.title}</p>
        <p className="text-body text-BFBFBF">{blok.detail}</p>
      </div>
    </div>
  );
}