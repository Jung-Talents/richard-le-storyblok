import type { BenefitItemBlockStoryblok } from '@/types/storyblok';
import { storyblokEditable } from '@storyblok/react';
import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';

interface BenefitItemProps {
  blok: BenefitItemBlockStoryblok;
}

export default function BenefitItem({ blok }: BenefitItemProps) {
  const { language } = useLanguage();
  
  // Get language-specific text
  const text = language === 'VI' ? blok.text_vi : blok.text_en;

  // Match original BenefitInfoCard styling from src/components/BenefitInfoCard.tsx
  return (
    <div
      {...storyblokEditable(blok as any)}
      className="flex flex-col text-[#F5F7FA]"
    >
      <div className="flex flex-col min-h-[162px] lg:min-h-[122px] mb-4">
        <Image
          className="w-10 h-10"
          src={blok.icon?.filename || ''}
          alt={blok.iconName || 'benefit icon'}
          width={40}
          height={40}
        />
        <p className="pt-4 text-body text-left">{text}</p>
      </div>
      <div className="border-b-[1px] border-595959">
        <p className="pb-2 text-595959 text-subtext">{blok.number}</p>
      </div>
    </div>
  );
}