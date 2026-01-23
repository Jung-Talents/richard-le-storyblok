import React from "react";
import { HeadingSideBarProps } from "@/interfaces/HeadingSideBar";
import Link from "next/link";

const HeadingSideBar: React.FC<HeadingSideBarProps> = ({
  headings,
  className,
}) => {
  return (
    <div className={`sticky h-full bg-white ${className}`}>
      {/* wrapper for list of headings */}
      <div className="min-h-96 grid grid-cols-3 ">
        {/* list of headings */}
        <ul className="text-right w-fit place-self-center grid gap-2 col-start-2 col-span-2 ">
          {headings.map((heading, index) => (
            // each heading
            <li key={index}>
              <Link
                href={`#${heading.replace(/\s+/g, "-").toLowerCase()}`} // replace spaces with hyphens + lowercase
                className="text-body text-8C8C8C hover:text-black"
                rel="noopener noreferrer"
                aria-label={`Link to ${heading}`}
              >
                {heading}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default HeadingSideBar;
