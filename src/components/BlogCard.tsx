import Image from "next/image";
import { BlogCardProps } from "@/interfaces/Resource&Faq";
import Link from "next/link";

const BlogCard = ({ title, readTime, image, href }: BlogCardProps) => {
  return (
    <div className="flex flex-col">
      <Link href={href} rel="noopener noreferrer">
        <Image
          src={image}
          alt={`Cover image for blog post titled ${title}`}
          className="w-full h-48 object-cover"
          priority={true}
        />
        <p className="mt-6 mb-2 text-body-medium text-141414 sm:line-clamp-2 sm:h-10 lg:line-clamp-3 lg:h-[60px]">
          {title}
        </p>
      </Link>
      <p className="text-body text-BFBFBF">{readTime}</p>
    </div>
  );
};

export default BlogCard;
