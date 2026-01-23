import { StaticImageData } from "next/image";

export interface BlogCardProps {
  title: string;
  readTime: string;
  image: string | StaticImageData;
  href: string;
}

export interface BlogListProps {
  title: string;
  blogList: BlogCardProps[];
}

export interface FaqProps {
  title: string;
  children: React.ReactNode;
}

export interface FaqComponentProps {
  title: string;
  faqs: FaqProps[];
}
