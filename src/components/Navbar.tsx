import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Logo from "public/icon/logo-navbar.svg";
import BurgerIcon from "public/icon/burger.svg";
import CloseIcon from "public/icon/close-menu.svg";
import AutraliaFlag from "public/icon/australia-flag.svg";
import VietNamFlag from "public/icon/vietnam-flag.svg";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { LANGUAGES } from "@/constants";
import RightArrow from "public/icon/right-arrow.svg";
import RightArrowBlack from "public/icon/right-arrow-black.svg";

const Navbar = () => {
  const [openNav, setOpenNav] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState<
    keyof typeof LANGUAGES
  >(LANGUAGES.EN);
  const [isFixed, setIsFixed] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);
  const { t, toggleLanguage, language } = useLanguage();

  // Capture navbar initial offset to toggle fixed position
  useEffect(() => {
    const navbarOffset = 0;

    const handleScroll = () => {
      if (window.scrollY >= navbarOffset) {
        setIsFixed(true);
      } else {
        setIsFixed(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close navbar when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenNav(false);
      }
    };

    if (openNav) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [openNav]);

  const handleNavItemClick = () => setOpenNav(false);

  return (
    <div
      ref={navRef}
      className={`py-4 md:w-[88.5%] xxl:w-[91.5%] w-full mx-auto md:top-5 left-1/2 -translate-x-1/2 px-8 z-50 bg-white md:rounded-lg ${
        isFixed ? "fixed" : "absolute"
      } ${openNav ? "!rounded-br-none" : ""}`}
    >
      <nav className="bg-white max-h-[768px] md:rounded-lg flex justify-between w-full">
        <Link href="/" className="w-fit" onClick={handleNavItemClick}>
          <Image
            src={Logo}
            alt="Richard Le Logo"
            width={250}
            height={250}
            className="w-[65px] h-[41px]"
          />
        </Link>
        <div className="flex items-center gap-4 relative">
          <div className="flex items-center gap-x-1 cursor-pointer relative">
            {openNav ? (
              <Image
                src={CloseIcon}
                alt="Close Icon"
                width={40}
                height={45}
                className="w-[40px] h-[45px]"
                priority={true}
                onClick={() => setOpenNav(!openNav)}
              />
            ) : (
              <>
                <div className="mr-4 hidden md:block transform transition-transform duration-200 ease-in-out hover:scale-110">
                  <Link
                    href="/contact-us"
                    className="text-body-medium rounded-lg border border-5480A3 bg-5480A3 shadow-sm shadow-5480A3 px-4 py-2 text-white"
                    onClick={handleNavItemClick}
                  >
                    Lets Chat!
                  </Link>
                </div>
                <Image
                  src={BurgerIcon}
                  alt="Burger Icon"
                  width={40}
                  height={45}
                  className="w-[40px] h-[45px]"
                  priority={true}
                  onClick={() => setOpenNav(!openNav)}
                />
              </>
            )}
          </div>
        </div>
        <div
          className={`absolute right-0 top-full md:w-80 w-full bg-white rounded-lg !rounded-t-none shadow-lg md:p-8 p-2 pt-4 z-10 overflow-hidden transform transition-all duration-500 ${
            openNav ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <p className="text-body mb-2">{t("navItemsTitle")[0].title}</p>
          <nav className="flex flex-col space-y-8 mb-14">
            <div>
              <ul className="space-y-2">
                {t("navItems").map((item) => (
                  <li key={item.key}>
                    <Link
                      className="group flex justify-between text-h6 text-BFBFBF hover:!text-141414 cursor-pointer"
                      href={item.href}
                      onClick={handleNavItemClick}
                    >
                      {item.label}
                      <Image
                        src={RightArrowBlack}
                        alt="Right Arrow"
                        width={20}
                        height={20}
                        className="group-hover:block hidden"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-body mb-2">{t("navItemsTitle")[1].title}</p>
              <ul className="space-y-2">
                {t("extraNavItems").map((item) => (
                  <li
                    key={item.key}
                    className="group flex justify-between text-h6 text-BFBFBF hover:!text-141414 cursor-pointer"
                  >
                    <Link href={item.href} onClick={handleNavItemClick}>
                      {item.label}
                    </Link>
                    <Image
                      src={RightArrowBlack}
                      alt="Right Arrow"
                      width={20}
                      height={20}
                      className="group-hover:block hidden"
                    />
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col gap-2">
              <Link
                className="text-body-medium text-5480A3 hover:text-5480A3/80 underline"
                href="mailto:email@example.com"
              >
                richard@richardle.com.au
              </Link>
              <a
                className="text-body-medium w-fit hover:text-black/75"
                href="tel:+61403239789"
              >
                +61403239789
              </a>
            </div>
            <Link
              href="/contact-us"
              className="max-w-[200px] w-full text-body-medium h-[44px] lg:text-black text-white lg:bg-transparent bg-5480A3 hover:bg-5480A3 hover:!text-white flex items-center justify-start px-[18px] py-[10px] gap-[8px] rounded-lg border border-solid border-D9D9D9 opacity-100 hover:opacity-90 transform transition-transform duration-200 ease-in-out hover:scale-110"
              onClick={handleNavItemClick}
            >
              Let&apos;s have a talk!
              <Image
                src={RightArrow}
                alt="Right Arrow"
                width={20}
                height={20}
              />
            </Link>
          </nav>
          <div className="flex items-center w-[206px] h-[40px]">
            {/* Language Selection */}
            <div
              onClick={() => {
                setSelectedLanguage(LANGUAGES.EN);
                if (language !== LANGUAGES.EN) toggleLanguage();
              }}
              className={`flex items-center cursor-pointer text-595959 ${
                selectedLanguage === LANGUAGES.EN ? "opacity-100" : "opacity-40"
              }`}
            >
              <Image
                src={AutraliaFlag}
                alt="English"
                className="w-6 h-4 mr-2"
              />
              <span>English</span>
            </div>

            <div className="w-4"></div>

            <div
              onClick={() => {
                setSelectedLanguage(LANGUAGES.VI);
                if (language !== LANGUAGES.VI) toggleLanguage();
              }}
              className={`flex items-center cursor-pointer text-595959 ${
                selectedLanguage === LANGUAGES.VI ? "opacity-100" : "opacity-40"
              }`}
            >
              <Image
                src={VietNamFlag}
                alt="Vietnamese"
                className="w-6 h-4 mr-2"
              />
              <span>Vietnamese</span>
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
