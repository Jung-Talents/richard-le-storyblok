import Banner from "@/components/Banner";
import ContactForm from "@/components/ContactForm";
import ParallaxSection from "@/components/ParallaxSection";
import { useState, useEffect } from "react";
import { useLanguage } from "@/context/LanguageContext";
import MetaTags from "@/components/MetaTag";
import { ScheduleList } from "@/interfaces/schedule-list";

const ContactUsPage = () => {
  const { t } = useLanguage();
  const contactUsContent = t("contactUsContent");

  const [isLargeScreen, setIsLargeScreen] = useState(false);

  useEffect(() => {
    const checkScreenSize = () => setIsLargeScreen(window.innerWidth > 1023);

    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);

    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

  const titleContactUs = isLargeScreen ? (
    <h4 className="text-h5 mb-4">{contactUsContent.title}</h4>
  ) : (
    <h5 className="text-h5 mb-4">{contactUsContent.title}</h5>
  );
  const [scheduleList, setScheduleList] = useState<ScheduleList[]>([]);
  const [scheduleTrigger, setScheduleTrigger] = useState(false); // State for re-triggering the calendar

  const fetchSchedule = async () => {
    const response = await fetch("/api/get-schedule", {
      headers: {
        "Content-Type": "application/json",
        "Time-Zone": Intl.DateTimeFormat().resolvedOptions().timeZone, // Automatically fetch timezone
      },
    });
    const schedule: ScheduleList[] = await response.json();

    setScheduleList(schedule);
  };

  useEffect(() => {
    fetchSchedule();
  }, []);

  useEffect(() => {
    fetchSchedule();
  }, [scheduleTrigger]);

  const refreshSchedule = () => {
    setScheduleTrigger((prev) => !prev); // Toggle state to trigger fetch
  };

  return (
    <>
      <MetaTag />
      <ParallaxSection>
        <Banner title="Contact Us" />
      </ParallaxSection>
      <div className="grid grid-cols-1 py-py-60 px-px-10 lg:grid-cols-contact-title lg:gap-x-5 xl:p-60 xl:gap-x-32">
        {titleContactUs}
        <div className="grid grid-cols-1 lg:grid-cols-contact-des lg:gap-x-5 xl:gap-x-44">
          <div className="text-686868 ">
            <span className="inline-block w-full text-body-light mb-2">
              {contactUsContent.shortDesPart1}
            </span>
            <span className="inline-block w-full text-body-light">
              {contactUsContent.shortDesPart2}
            </span>
          </div>
          <div className="grid grid-cols-1 pt-pt-60 lg:pt-0">
            <h6 className="text-h6 mb-2">{contactUsContent.titleForm}</h6>
            <p className="text-8C8C8C text-body-light mb-6">
              {contactUsContent.desForm}
            </p>
            <ContactForm
              scheduleList={scheduleList}
              refreshSchedule={refreshSchedule}
            />
          </div>
        </div>
      </div>
    </>
  );
};
export default ContactUsPage;

const MetaTag = () => {
  return (
    <MetaTags
      page="ContactUs"
      title="Richard Property Adviser | Contact us"
      description="Better yet, see us in person! We love our customers, so feel free to visit during normal business hours."
      url={process.env.NEXT_PUBLIC_URL + "/contact-us"}
    />
  );
};
