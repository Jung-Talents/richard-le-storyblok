import type { IntroductionBlockStoryblok } from '@/types/storyblok';
import { storyblokEditable } from '@storyblok/react';
import ProfileCard from '@/components/ProfileCard';
import { useLanguage } from '@/context/LanguageContext';

// Helper function to extract text content from Storyblok rich text
function extractTextFromRichText(node: any): string {
  if (typeof node === 'string') {
    return node;
  }
  if (!node) return '';
  // Handle Storyblok rich text document structure
  if (node.content && Array.isArray(node.content)) {
    return node.content.map(extractTextFromRichText).join('');
  }
  if (node.type === 'text' && node.text) {
    return node.text;
  }
  if (node.text) {
    return node.text;
  }
  if (Array.isArray(node)) {
    return node.map(extractTextFromRichText).join('');
  }
  if (node.children && Array.isArray(node.children)) {
    return node.children.map(extractTextFromRichText).join('');
  }
  return '';
}

interface IntroductionBlockProps {
  blok: IntroductionBlockStoryblok;
}

export default function IntroductionBlock({ blok }: IntroductionBlockProps) {
  const { language } = useLanguage();

  // Get language-specific text
  const title = language === 'VI' ? blok.title_vi : blok.title_en;
  const contentRaw = language === 'VI' ? blok.content_vi : blok.content_en;
  const textLink = language === 'VI' ? blok.textLink_vi : blok.textLink_en;

  // Convert Storyblok data to ProfileCardProps format
  const imageUrl = typeof blok.image === 'string' ? blok.image : blok.image?.filename;

  // Handle rich text content - extract plain text from Storyblok rich text format
  const contentText = typeof contentRaw === 'string' 
    ? contentRaw 
    : extractTextFromRichText(contentRaw || {});

  const profileCardData = {
    title,
    content: contentText,
    textLink,
    image: imageUrl || '',
    href: blok.href,
    isSwapped: false, // Introduction always has image on left
  };

  return (
    <div {...storyblokEditable(blok as any)}>
      {/* Profile Card Section - using original ProfileCard component for consistent design */}
      <div className="lg:pt-6 lg:pb-7 pb-10 space-y-20 bg-white lg:bg-F5F7FA">
        <ProfileCard {...profileCardData} />
      </div>
    </div>
  );
}