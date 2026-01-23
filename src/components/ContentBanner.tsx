import Image from "next/image";
import Link from "next/link";
import Logo from "public/icon/logo-navbar.svg";

const ContentBanner = () => {
  return (
    <section className="md:p-[60px] border-primary bg-EAEFF4">
      {/* content & bg images */}
      <div className="py-[60px] lg:pl-40 md:pl-16 pl-8 bg-content-banner bg-no-repeat bg-[60%_50%] bg-cover w-full">
        {/* content wrapper */}
        <div className="w-fit space-y-6">
          <Link
            href="/contact-us"
            className="w-fit"
            rel="noopener noreferrer"
            aria-label="Richard property advisor homepage"
          >
            <Image
              src={Logo}
              width={65}
              height={65}
              alt="Richard property advisor logo"
              className="w-16"
              priority={true}
            />
          </Link>
          <p className="text-h4 mbl:max-w-[284px] max-w-[250px] select-none">
            Start finding your perfect home now!
          </p>
          {/* Contact Us Button */}
          <div>
            <Link
              href="/contact-us"
              rel="noopener noreferrer"
              aria-label="Contact us"
              className="bg-secondary hover:bg-BC930E py-2 px-6 rounded-full text-white text-body-medium"
            >
              Contact us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContentBanner;
