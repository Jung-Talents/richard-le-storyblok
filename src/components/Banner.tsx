import Link from "next/link";

interface BannerProps {
  title: string;
}

const Banner: React.FC<BannerProps> = ({ title }) => {
  return (
    <div className="bg-202020 text-white lg:px-14 px-3 lg:py-8 py-6 flex items-end justify-between lg:h-[70vh] md:h-[50vh] h-[40vh]">
      {/* Bottom Left - Title */}
      <h1 className="lg:text-h1 md:text-h2 text-h3 capitalize self-end">
        {title}
      </h1>
      {/* Bottom Right - Contact Information */}
      <div className="md:block hidden text-left text-lg space-y-2 self-end">
        <div>
          <Link href="tel:+61403239789">+61403239789</Link>
        </div>
        <div>
          <Link href="mailto:richard@richardle.com.au" className="underline">
            richard@richardle.com.au
          </Link>
        </div>
        <div>
          <Link
            href="https://www.google.com/maps/search/?api=1&query=Unit+4%2F78+Thorney+Road+Fairfield+West+NSW+2165"
            target="_blank"
            rel="noopener noreferrer"
          >
            Unit 4/78 Thorney Road Fairfield West NSW 2165
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Banner;
