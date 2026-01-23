import React, { useEffect, useRef, useState } from "react";

interface ParallaxSectionProps {
  children: React.ReactNode;
}

const ParallaxSection: React.FC<ParallaxSectionProps> = ({ children }) => {
  const [height, setHeight] = useState<number>(0);
  const parallaxRef = useRef<HTMLDivElement | null>(null);

  // Calculate child height
  useEffect(() => {
    if (parallaxRef.current) {
      const updateHeight = () => {
        setHeight(parallaxRef.current?.scrollHeight || 0);
      };
      updateHeight(); // Update on mount

      // Optionally, you can update height on window resize
      window.addEventListener("resize", updateHeight);
      return () => window.removeEventListener("resize", updateHeight);
    }
  }, [parallaxRef]);

  // Handle scroll and apply parallax effect
  const handleScroll = () => {
    const scrollPosition = window.scrollY;
    const parallaxElement = parallaxRef.current;
    if (parallaxElement) {
      // Add parallax effect by translating the element based on scroll position
      const offset = scrollPosition * 0.5; // Adjust the factor for stronger/weaker effect
      parallaxElement.style.transform = `translateY(${offset}px)`;
    }
  };

  useEffect(() => {
    // Attach scroll event listener
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className="relative z-0 overflow-hidden"
      style={{ height: `${height}px`, position: "relative" }}
    >
      <div
        ref={parallaxRef}
        className="absolute inset-0 z-[-1]" // Move the parallax element underneath
        style={{ willChange: "transform" }}
      >
        {children}
      </div>
    </div>
  );
};

export default ParallaxSection;
