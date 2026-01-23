import Image from "next/image";
import React, { useState } from "react";
import chevronRight from "public/icon/chevron-right.svg";

interface AccordionItemProps {
  title: string;
  children: React.ReactNode;
  isExpand?: boolean;
}

const AccordionItem = ({
  title,
  children,
  isExpand = false,
}: AccordionItemProps) => {
  const [expand, setExpand] = useState<boolean>(isExpand);

  return (
    <div className="px-3">
      <div
        className={`flex py-4 relative justify-between items-center cursor-pointer gap-1 h-full`}
        onClick={() => setExpand((prevExpand) => !prevExpand)}
      >
        <p className="text-body-medium text-141414">{title}</p>
        <Image
          className={`transform transition-transform ease-in-out select-none duration-150 ${
            expand ? "rotate-90" : ""
          }`}
          src={chevronRight}
          alt="Chevron icon"
        ></Image>
      </div>
      <div
        className={`${
          expand
            ? "opacity-100 max-h-screen mb-4 mt-2"
            : "opacity-0 max-h-0 overflow-hidden"
        } transition-all duration-300 text-595959 text-body`}
      >
        {children}
      </div>
    </div>
  );
};

export default AccordionItem;
