import React from "react";
import { SideNavigationItemProps } from "@/interfaces/ServicesPage";
import Link from "next/link";
import Image from "next/image";
import LeftArrow from "public/icon/left-arrow-black.svg";
export default function SideNavigation({ items }: SideNavigationItemProps) {
  const handleClick = (
    event: React.MouseEvent<HTMLAnchorElement, MouseEvent>,
    href: string
  ) => {
    event.preventDefault();
    const targetElement = document.querySelector(href);
    const offset = 40;

    if (targetElement) {
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="flex items-center justify-center mt-[75%] mb-[86.67%] top-[160px] sticky">
      <div className="flex flex-col gap-4">
        {items.map((item, index) => (
          <div
            key={index}
            className="flex items-center transition-transform duration-300 hover:text-black group"
          >
            <Link
              href={item.href}
              aria-label={`Go to ${item}`}
              rel="noopener noreferrer"
              className="text-body text-8C8C8C text-right w-[8.3125rem] hover:text-black transform group-hover:font-bold group-hover:-translate-x-4 transition-transform duration-500"
              onClick={(event) => handleClick(event, item.href)}
            >
              <span>{item.label.replace(/\'/g, "&#39;s")}</span>
            </Link>
            <Image
              src={LeftArrow}
              width={24}
              height={24}
              alt="arrow-right"
              className="opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
