import { ServicesContent } from "@/types/services-translations";

export interface ServicesPageGetYourNeedsProps {
  content: ServicesContent["servicesPageNeeds"];
  swiperData: ServicesContent["swiperData"];
}

export interface ServicesPageWorthProps {
  content: ServicesContent["servicesPageWorth"];
  frameData: ServicesContent["frame"];
  subscribeData: ServicesContent["servicesPageSubscribe"];
}

export interface ServicesPageBenefitsProps {
  title: string;
  mobileData: ServicesContent["mobileServicesBenefits"];
  desktopData: ServicesContent["desktopServicesBenefits"];
}

export interface SwiperCardProps {
  title: string;
  content: string;
}

export interface FrameCardProps {
  title: string;
  content: string;
  icon: string;
}

export interface SideNavigationItemProps {
  items: { href: string; label: string }[];
}
