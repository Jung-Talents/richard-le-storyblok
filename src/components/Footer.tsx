import Image from "next/image";
import Link from "next/link";
import Logo from "public/icon/logo-navbar.svg";
import ButtonWithIcon from "./ButtonWithIcon";
import RightArrow from "public/icon/right-arrow.svg";
import { useEffect, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Footer = () => {
  const { t } = useLanguage();
  const [isTablet, setIsTablet] = useState(false);
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024) {
        setIsTablet(true);
      } else {
        setIsTablet(false);
      }
    };

    window.addEventListener("resize", handleResize);

    handleResize();

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return emailRegex.test(email);
  };

  const handleSubscribe = async () => {
    setIsLoading(true);

    if (!validateEmail(email)) {
      toast.error("Please enter a valid email address.");
      setIsLoading(false);
      return;
    }

    const payload = JSON.stringify({
      email: email,
    });

    try {
      const response = await fetch(
        "https://script.google.com/macros/s/AKfycbxa9OlOPmjG33dhvkoa1fjzHlFu5x3hLXODaViU8-IvJa8cOoiYNmtvh0wRA8fLVtK2/exec",
        {
          method: "POST",
          body: payload,
        }
      );

      if (!response.ok) {
        throw new Error(`Server error: ${response.status}`);
      }

      toast.success("Thank you for subscribing!");
      setEmail("");
    } catch (error) {
      toast.error("Failed to subscribe. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  };

  const contactSection = t("footerItems").map((data, index) => (
    <div
      className="flex flex-col md:ml-0 ml-4 gap-4 max-w-52 md:max-w-60"
      key={index}
    >
      <p className="text-body text-888888">{data.contact}</p>
      <div className="space-y-2">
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
  ));

  const navigationSection = t("footerItems").map((data, index) => (
    <div
      className="flex flex-col gap-4 xxl:min-w-[10.2083vw] lg:min-w-[14.2083vw]"
      key={index}
    >
      <p className="text-body text-888888">{data.navigation}</p>
      <div className="flex flex-col space-y-2">
        {t("footerNavLinks").map((item, index) => (
          <ButtonWithIcon
            key={index}
            icon={null}
            alternativeIcon={!isTablet ? RightArrow : null}
            textColor="white"
            textSize={isTablet ? "body-bold" : "h6"}
            link={item.href}
            haveLineAnimation={false}
            haveGap={true}
          >
            {item.label}
          </ButtonWithIcon>
        ))}
      </div>
    </div>
  ));

  const followUsSection = t("footerItems").map((data, index) => (
    <div className="flex flex-col gap-4 lg:min-w-[15.2083vw]" key={index}>
      <p className="text-body text-888888">{data.follow}</p>
      <div className="space-y-4">
        <ButtonWithIcon
          icon={RightArrow}
          textColor="white"
          textSize={isTablet ? "body-bold" : "h6"}
          link={`https://api.whatsapp.com/send/?phone=610403239789&text&type=phone_number&app_absent=0`}
          haveLineAnimation={false}
        >
          Whatsapp
        </ButtonWithIcon>
        <ButtonWithIcon
          icon={RightArrow}
          textColor="white"
          textSize={isTablet ? "body-bold" : "h6"}
          link="https://www.google.com/maps"
          haveLineAnimation={false}
        >
          {data.direction}
        </ButtonWithIcon>
        <div>
          <Link
            href="https://www.yourmortgage.com.au/first-home-buyer-loans/"
            target="_blank"
            className="text-body-light underline"
          >
            {data.loanCalculator}
          </Link>
        </div>
      </div>
    </div>
  ));

  return (
    <>
      <ToastContainer />
      {isLoading && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="justify-items-center">
            <svg
              className="animate-spin h-12 w-12 -ml-2 text-white"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              ></circle>
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8v8H4z"
              ></path>
            </svg>
            <p className="text-white mt-4 select-none">
              Processing subscribe...
            </p>
          </div>
        </div>
      )}
      <footer className="flex flex-col lg:gap-16 gap-10 bg-262626 text-white py-12 xxl:px-[70px] md:px-12 mbl:px-3 px-[10px]">
        {t("footerItems").map((data, index) => (
          <div key={index}>
            {/* Top */}
            <div>
              <div className="lg:grid lg:grid-cols-12 lg:gap-10 space-y-8">
                <div className="col-span-7 w-fit">
                  <h5 className="text-h5 mb-4">{data.heading}</h5>
                  <p className="text-body-light max-w-[414px]">
                    {data.summary}
                  </p>
                </div>
                <div className="col-span-5 space-y-2">
                  <p className="text-subtext">{data.email}</p>
                  <div className="flex flex-col md:flex-col gap-4">
                    {/* Email Input */}
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Yourname@email.com"
                      className="text-h6 border-b-[1px] pb-2 bg-transparent text-gray-400 placeholder-gray-500 outline-none flex-grow"
                    />

                    {/* Subscribe Button */}
                    <button
                      onClick={handleSubscribe}
                      className="bg-secondary w-fit hover:opacity-90 text-white font-semibold py-2 px-6 rounded-full ml-auto"
                    >
                      {data.subscribe}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom */}
            <div className="grid lg:grid-cols-12 grid-cols-4 md:gap-x-4 lg:gap-x-0">
              <div className="flex flex-col gap-6 xxl:col-span-4 lg:col-span-4 md:col-span-4 mbl:col-span-4 col-span-3 h-fit">
                <Link href="/" className="w-fit">
                  <Image
                    src={Logo}
                    width={450}
                    height={450}
                    alt="logo"
                    className="md:w-32 w-24"
                  />
                </Link>
                <p className="md:text-body text-body-light md:max-w-none mbl:max-w-80">
                  {data.tradingHours}
                </p>
              </div>
              <div className="col-start-6 flex xxl:gap-10 xl:gap-6 xxl:space-x-10 space-x-6">
                {contactSection}

                {!isTablet && navigationSection}

                {!isTablet && followUsSection}
              </div>
            </div>
            <div className="grid grid-cols-2">
              {isTablet && (
                <div className="col-span-1 ">{navigationSection}</div>
              )}

              {isTablet && (
                <div className="col-span-1 sm:ml-10">{followUsSection}</div>
              )}
            </div>
          </div>
        ))}
        <ToastContainer position="top-right" autoClose={3500} />
      </footer>
    </>
  );
};

export default Footer;
