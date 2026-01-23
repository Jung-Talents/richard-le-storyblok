import { ServicesPageBenefitsProps } from "@/interfaces/ServicesPage";
import Image from "next/image";
import { useEffect, useState } from "react";

const ServicesPageBenefits = ({ title, mobileData, desktopData }: ServicesPageBenefitsProps) => {
    const [benefitsData, setBenefitsData] = useState(desktopData);

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth < 1280) {
                setBenefitsData(mobileData);
            } else {
                setBenefitsData(desktopData);
            }
        };
        // Initial check
        handleResize();
        // Add event listener
        window.addEventListener("resize", handleResize);
        // Cleanup event listener
        return () => window.removeEventListener("resize", handleResize);
    }, [mobileData, desktopData]);

    return (
        <div id="services-page-benefits" className="flex flex-col sm:gap-10 sm:pl-14 pl-[10px] gap-8 bg-F5F7FA">
            <h1 className="sm:text-h3 text-h5 mt-[60px] sm:mt-[100px] max-w-[61.188rem]">{title}</h1>
            <div className="grid sm:grid-cols-2 xl:grid-cols-3 grid-cols-1 gap-x-8 gap-y-8 mb-10 sm:mb-16 sm:w-[75vw] max-w-[61.188rem]">
                {benefitsData.map((data, index) => (
                    // Hidden the last benefit info on the mobile screen
                    <div className="flex flex-col text-[#141414] px-6 sm:px-0" key={index}>
                        <div className="sm:hidden block border-b-[1px] border-595959">
                            <p className="pb-2 text-595959 text-subtext">{data.number}</p>
                        </div>
                        <div className="flex flex-col h-[8.625rem] pt-6 sm:pt-0">
                            <Image className="w-10 h-10" src={data.icon} alt={data.iconName} />
                            <p className="pt-4 pb-6 text-body text-left">{data.text}</p>
                        </div>
                        <div className="sm:block hidden border-b-[1px] border-595959">
                            <p className="pb-2 text-595959 text-subtext">{data.number}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ServicesPageBenefits;
