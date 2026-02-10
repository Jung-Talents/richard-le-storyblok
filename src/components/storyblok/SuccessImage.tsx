import type { SuccessImageBlockStoryblok } from "@/types/storyblok";
import { storyblokEditable } from "@storyblok/react";
import Image from "next/image";

interface SuccessImageProps {
  blok: SuccessImageBlockStoryblok;
}

export default function SuccessImage({ blok }: SuccessImageProps) {
  const imageUrl =
    typeof blok.image === "string" ? blok.image : blok.image?.filename;

  // Match original success story images styling - portrait/vertical aspect ratio
  // Use object-contain to show full portrait images without cropping
  return (
    <div
      {...storyblokEditable(blok as any)}
      className="relative w-full h-[1100px] rounded-lg overflow-hidden bg-gray-100"
    >
      {imageUrl && (
        <Image
          src={imageUrl}
          alt={blok.alt || "Success story"}
          fill
          className="object-cover w-full h-full"
        />
      )}
    </div>
  );
}