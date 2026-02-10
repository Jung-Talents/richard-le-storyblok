import type { ReviewBlockStoryblok } from '@/types/storyblok';
import { storyblokEditable } from '@storyblok/react';
import Image from 'next/image';

interface ReviewItemProps {
  blok: ReviewBlockStoryblok;
}

export default function ReviewItem({ blok }: ReviewItemProps) {
  // Handle missing/undefined image
  const imageUrl = blok.image
    ? typeof blok.image === "string"
      ? blok.image
      : blok.image.filename
    : null;

  return (
    <div {...storyblokEditable(blok as any)} className="bg-gray-50 p-6 rounded-lg shadow-md h-full">
      <div className="flex items-center mb-4">
        <div className="w-12 h-12 relative mr-4 flex-shrink-0">
          {imageUrl ? (
            <Image
              src={imageUrl}
              alt={blok.name}
              fill
              className="rounded-full object-cover"
            />
          ) : (
            // Fallback avatar when image is missing
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white font-bold text-sm">
              {blok.name.charAt(0).toUpperCase()}
            </div>
          )}
        </div>
        <div>
          <h4 className="font-semibold text-gray-800">{blok.name}</h4>
        </div>
      </div>

      <div className="flex mb-4">
        {[...Array(5)].map((_, i) => (
          <svg
            key={i}
            className={`w-5 h-5 ${
              i < blok.rating ? 'text-yellow-400' : 'text-gray-300'
            }`}
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.16c.969 0 1.371 1.24.588 1.81l-3.368 2.448a1 1 0 00-.364 1.118l1.286 3.957c.3.921-.755 1.688-1.54 1.118L10 13.347l-3.368 2.448c-.784.57-1.838-.197-1.539-1.118l1.286-3.957a1 1 0 00-.364-1.118L2.647 9.384c-.784-.57-.38-1.81.588-1.81h4.16a1 1 0 00.95-.69l1.286-3.957z" />
          </svg>
        ))}
      </div>

      <p className="text-gray-700 italic">&quot;{blok.content}&quot;</p>
    </div>
  );
}