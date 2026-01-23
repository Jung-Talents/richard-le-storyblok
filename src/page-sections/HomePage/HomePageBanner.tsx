import { useEffect, useState } from "react";

const HomePageBanner = () => {
  const [heroText, setHeroText] = useState("");

  useEffect(() => {
    const handleResize = () => {
      if (window.outerHeight >= 768) {
        setHeroText("Your most trusted adviser & professional services");
      }
      setHeroText("Most trusted advise & professional services");
    };

    handleResize();

    window.addEventListener("resize", handleResize);

    // Cleanup event listener on unmount
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="relative w-auto md:h-[100vh] h-[50vh]">
      {/* Background Image */}
      <div className="absolute inset-0 md:bg-hero-image bg-hero-image-mobile filter brightness-75 bg-cover bg-center bg-no-repeat"></div>

      {/* Content and Overlay */}
      <div className="absolute inset-0 z-10 flex h-full items-end md:p-14 p-3">
        <h1 className="md:text-h1 text-h3 text-white max-w-[65%] md:max-w-[75%] xl:max-w-[60%]">
          {heroText}
        </h1>
      </div>
    </div>
  );
};

export default HomePageBanner;
