import { AboutUsContent, MyJourneyCardProps } from "@/interfaces/AboutUsPage";
import century21Image from "public/images/my-journey/century21-image.png";
import cmwBankImage from "public/images/my-journey/cmw.png";
import instaPropertyImage from "public/images/my-journey/insta-property.png";
import rayWhiteImage from "public/images/my-journey/ray-white.png";
import thriveHomesImage from "public/images/my-journey/thrive-homes.png";
import anzImage from "public/images/my-journey/anz.png";
import checkerImage from "public/icon/logo-navbar.svg";
import ourStoryBannerImage from "public/images/our-story-image-example.jpeg";

const SECTION_TITLE = ["Câu chuyện của chúng tôi", "Hành trình của tôi"];

// Added this code to use the shared component with services page
const HEADINGS = SECTION_TITLE.map(
  (heading) =>
    ({
      href: `#${heading.replace(/\s+/g, "-").toLowerCase()}`,
      label: heading,
    } as const)
);

const OUR_STORY_CONTENT = {
  bannerImage: ourStoryBannerImage,
  quotes: [
    `Bất kỳ ai cũng có thể trở thành Người đại diện mua hàng, tuy nhiên, không phải Người đại diện mua hàng nào cũng xuất thân từ Top Sales Agent.`,
    `Sự khác biệt nằm ở Kinh nghiệm, Kỹ năng đàm phán và Khả năng làm việc tốt với các Sales Agent khác để giúp khách hàng đạt được kết quả tốt nhất có thể.`,
  ],
  author: `Richard Le`,
  description: `Làm việc với vai trò là một sales agent trong gần một thập kỷ là một hành trình đầy cảm xúc. Tư duy mạnh mẽ của tôi luôn là giúp chủ nhà tiếp thị bất động sản của họ và đạt được kết quả tốt nhất. Thật đáng khen khi thấy các người bán thành công khi có những đại diện tốt nhất bên cạnh. Tuy nhiên, tôi cảm thấy rất buồn khi thấy những người mua thiếu kinh nghiệm bỏ lỡ cơ hội do thiếu hướng dẫn. Tôi luôn tự hỏi điều gì xảy ra với những người mua thiếu kinh nghiệm đó. Mối quan tâm này chính là động lực chính thúc đẩy tôi trở thành Top Buyer Agent, đảm bảo họ nhận được sự hỗ trợ cần thiết trong từng bước. Nhiệm vụ này mang lại mục đích cho công việc của tôi, tiếp thêm đam mê và sự cống hiến mỗi ngày.`,
  valueContent: `Tại Richard Property Adviser, chúng tôi luôn đặt sự trung thực, minh bạch và cam kết tận tâm với khách hàng lên hàng đầu. Chúng tôi luôn đứng về phía người mua, đặt lợi ích của họ lên trước và bảo vệ quyền lợi của họ trong suốt quá trình. Với phương châm làm việc chú trọng vào chất lượng và sự phục vụ tận tình, chúng tôi mong muốn giúp khách hàng có một hành trình bất động sản đơn giản hơn, từ đó đưa ra những quyết định sáng suốt và tự tin, mang lại thành công lâu dài và sự hài lòng trọn vẹn.`,
  missionContent: `Sứ mệnh của chúng tôi là giúp người mua bất động sản tự tin hơn bằng cách cung cấp những lời khuyên chuyên sâu, sự hỗ trợ tận tình và những chiến lược thông minh trong suốt hành trình. Chúng tôi luôn đam mê công việc của mình, cam kết rằng không ai sẽ bỏ lỡ cơ hội vì thiếu kinh nghiệm hay cảm thấy không chắc chắn.`,
};

const MY_JOURNEY_CONTENT: MyJourneyCardProps[] = [
  {
    companyName: `Century 2 Network`,
    occupation: `Cựu Đại diện bán hàng`,
    companyLogo: century21Image,
  },
  {
    companyName: `Ray White Network`,
    occupation: `Cựu Đại lý Bất động sản được cấp phép`,
    companyLogo: rayWhiteImage,
  },
  {
    companyName: `Thrive Home Builders`,
    occupation: `Chuyên viên Tư vấn bán nhà mới`,
    companyLogo: thriveHomesImage,
  },
  {
    companyName: `INSTA Property`,
    occupation: `Chuyên viên mua bán bất động sản`,
    companyLogo: instaPropertyImage,
  },
  {
    companyName: `Commonwealth Bank`,
    occupation: `Chuyên viên Tư vấn Vay mua nhà`,
    companyLogo: cmwBankImage,
  },
  {
    companyName: `ANZ Australia`,
    occupation: `Quản lý Vay mua nhà & Đầu tư`,
    companyLogo: anzImage,
  },
  {
    companyName: `Richard Property Adviser - RPA`,
    occupation: `Giám đốc`,
    companyLogo: checkerImage,
  },
];

const VI_ABOUT_US_TRANSLATIONS: AboutUsContent = {
  SECTION_TITLE,
  HEADINGS,
  OUR_STORY_CONTENT,
  MY_JOURNEY_CONTENT,
};

export default VI_ABOUT_US_TRANSLATIONS;
