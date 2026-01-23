import downloadIcon from "public/icon/download.svg";
import downloadIconGrey from "public/icon/download-8C8C8C.svg";
import Image from "next/image";

const BusinessGuideDownload = () => {
  return (
    // download button so cannot use <Link>
    <a
      className="relative grid grid-flow-col gap-2 w-fit pt-1 pb-3 group transform ease-in-out text-141414 lg:text-8C8C8C hover:text-141414"
      href="/a-guide-to-buyers-agents.pdf"
      download="A-Guide-to-Buyers-Agents.pdf"
      rel="noopener noreferrer"
      aria-label="Download Business Guide"
    >
      <span className="text-body-medium uppercase relative z-10">
        OUR BUSINESS GUIDE
      </span>

      {/* Download Icons */}
      <div className="relative w-5 h-5">
        <Image
          src={downloadIcon}
          alt="Download our business guide"
          width={20}
          height={20}
          className="absolute inset-0 w-full h-full group-hover:opacity-100 transition-opacity duration-300 ease-in-out"
        />
        <Image
          src={downloadIconGrey}
          alt="Download our business guide"
          width={20}
          height={20}
          className="lg:absolute inset-0 hidden w-full h-full lg:block group-hover:opacity-0 transition-opacity duration-300 ease-in-out"
        />
      </div>

      {/* Animated Border */}
      <span className="absolute bottom-0 left-0 lg:w-0 w-full h-[1px] bg-black transition-all duration-500 ease-in-out lg:group-hover:w-full"></span>
    </a>
  );
};

export default BusinessGuideDownload;
