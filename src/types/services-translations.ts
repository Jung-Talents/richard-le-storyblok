import { BenefitInfoCardProps } from "@/interfaces/HomePage";
import { FrameCardProps, SwiperCardProps } from "@/interfaces/ServicesPage";
import { StaticImageData } from "next/image";

export interface ServicesContent {
    swiperData: SwiperCardProps[];
    sideNavItems: { href: string; label: string }[];
    servicesPageNeeds: { 
      title: string; 
      desktopImage: StaticImageData; 
      mobileImage: StaticImageData 
    };
    servicesPageWorth: { title: string };
    frame: FrameCardProps[];
    servicesPageSubscribe: { title: string; content: string; body: { inputLabel: string, buttonText: string } };
    servicesPageBenefits: { title: string };
    mobileServicesBenefits: BenefitInfoCardProps[];
    desktopServicesBenefits: BenefitInfoCardProps[];
}