import { ServicesPageWorthProps } from "@/interfaces/ServicesPage";
import Image from "next/image";
import { useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function ServicesPageWorth({
  content,

  frameData,

  subscribeData,
}: ServicesPageWorthProps) {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);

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
      <div id="services-page-worth" className="flex">
        <div className="flex flex-col gap-10 lg:pl-14 xl:pr-56 lg:pr-24 px-3 bg-F5F7FA w-full">
          <h1 className="text-h5 sm:text-h4 sm:mt-[100px] mt-10 max-w-[31.375rem]">
            {content.title.replace(/\'/g, "&#39;s")}
          </h1>
          <div className="grid lg:grid-cols-2 xl:grid-rows-2 gap-4 sm:mb-5">
            {frameData.map((frame) => (
              <div
                key={frame.title}
                className="flex xl:flex-row flex-col items-start p-6 md:gap-8 gap-10 bg-white"
              >
                <Image src={frame.icon} alt="Icon" />
                <div className="flex flex-col gap-4">
                  <h1 className="text-h6 sm:h-9 sm:pt-2">{frame.title}</h1>
                  <p className="text-body text-8C8C8C">{frame.content}</p>
                </div>
              </div>
            ))}
            <div className="p-6 bg-262626 bg-services-aperture bg-no-repeat bg-right-bottom">
              <div className="flex flex-col text-white gap-2">
                <h1 className="text-h5">{subscribeData.title}</h1>
                <p className="text-body-light">{subscribeData.content}</p>
              </div>
              <div className="flex flex-col mt-6 gap-2">
                <p className="sm:text-body-bold text-subtext text-white">
                  {subscribeData.body.inputLabel}
                </p>
                <div className="flex flex-col gap-4">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Yourname@email.com*"
                    className="text-h6 h-11 border-b-[1px] pb-2 bg-transparent text-gray-400 placeholder-gray-500 outline-none flex-grow"
                  />
                  <button
                    onClick={handleSubscribe}
                    className="bg-secondary w-fit hover:opacity-90 text-white text-body-medium py-2 px-6 rounded-full ml-auto"
                  >
                    {subscribeData.body.buttonText}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
