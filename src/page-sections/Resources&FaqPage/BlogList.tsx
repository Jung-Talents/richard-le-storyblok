import { useEffect, useState } from "react";
import BlogCard from "@/components/BlogCard";
import { BlogCardProps, BlogListProps } from "@/interfaces/Resource&Faq";

const BlogList = ({ blogList, title }: BlogListProps) => {
  const [blogs, setBlogs] = useState<BlogCardProps[]>([]);
  const [visibleCount, setVisibleCount] = useState(0);
  const [initialCount, setInitialCount] = useState(0); // Tracks the initial count based on screen size

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setInitialCount(4);
        setVisibleCount(4);
      } else if (window.innerWidth < 1024) {
        setInitialCount(6);
        setVisibleCount(6);
      } else {
        setInitialCount(9);
        setVisibleCount(9);
      }
    };

    window.addEventListener("resize", handleResize);
    handleResize();

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const handleSeeMore = () => {
    setVisibleCount((prevCount) => prevCount + 3); // Load 3 more blogs on each click
  };

  const handleSeeLess = () => {
    setVisibleCount(initialCount); // Reset to the initial count
  };

  return (
    <div className="px-[10px] flex flex-col items-center lg:items-start lg:flex-row lg:mt-20">
      <h5 className="container sm:mx-0 text-h5 lg:text-h4 lg:w-48 mt-10 lg:mt-0 mb-8 xl:ml-16">
        {title}
      </h5>
      <div className="container lg:max-w-[750px] flex flex-col gap-3 mb-10 lg:mb-9 sm:grid sm:grid-cols-2 sm:gap-8 lg:grid-cols-3">
        {blogList.slice(0, visibleCount).map((blog, index) => (
          <BlogCard key={index} {...blog} />
        ))}

        {/* Buttons */}
        <div className="col-span-3 flex justify-center gap-4 mt-4">
          {visibleCount > initialCount && (
            <button
              onClick={handleSeeLess}
              className="px-4 py-2 bg-secondary text-white rounded hover:bg-secondary/90"
            >
              See Less
            </button>
          )}
          {visibleCount < blogList.length && (
            <button
              onClick={handleSeeMore}
              className="px-4 py-2 bg-primary text-white rounded hover:bg-primary/90"
            >
              View More
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default BlogList;
