import { StaticImageData } from "next/image";

export interface MyJourneyCardProps {
  companyName: string;
  occupation: string;
  companyLogo: string | StaticImageData;
}

export type AboutUsContent = {
  SECTION_TITLE: string[];
  HEADINGS: {
    readonly href: `#${string}`;
    readonly label: string;
  }[];
  OUR_STORY_CONTENT: {
    bannerImage: StaticImageData;
    quotes: string[];
    author: string;
    description: string;
    valueContent: string;
    missionContent: string;
  };
  MY_JOURNEY_CONTENT: MyJourneyCardProps[];
};
