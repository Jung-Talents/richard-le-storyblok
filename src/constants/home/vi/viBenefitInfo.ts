import { BenefitInfoCardProps } from "@/interfaces/HomePage";
import { benefitIcons } from "../benefit-icons";

export const VI_BENEFIT_CONTAINER = {
  title: "Tại sao bạn nên tin tưởng chúng tôi",
  summary:
    "Một đại lý giúp người mua xử lý tất cả các chi tiết, giúp bạn đưa ra quyết định thông minh và giảm bớt căng thẳng",
  expertiseTitle: "Bạn đang trả tiền cho những dịch vụ sau",
  expertiseSummary:
    "Đại lý người mua cung cấp một dịch vụ toàn diện giúp quá trình mua bất động sản hiệu quả hơn, ít căng thẳng hơn và đạt được thành công.",
  serviceLink: "DỊCH VỤ CỦA CHÚNG TÔI",
  storyTitle: "Câu chuyện thành công",
  storySummary:
    "Thành công của khách hàng là thành công của chúng tôi. Hãy xem cách chúng tôi đã giúp các cá nhân tìm được ngôi nhà lý tưởng, vượt qua thử thách và đạt được kết quả vượt quá mong đợi. Mỗi câu chuyện là minh chứng cho cam kết và chuyên môn của chúng tôi.",
};

export const VI_BENEFIT_INFO: BenefitInfoCardProps[] = [
  {
    icon: benefitIcons.setting,
    iconName: "setting",
    text: "Tìm kiếm và chọn lọc các bất động sản đáp ứng tiêu chí của bạn.",
    number: "01",
  },
  {
    icon: benefitIcons.dollar,
    iconName: "dollar",
    text: "Nghiên cứu để xác định mức giá hợp lý.",
    number: "02",
  },
  {
    icon: benefitIcons.conversation,
    iconName: "conversation",
    text: "Đàm phán giá cả thay bạn.",
    number: "03",
  },
  {
    icon: benefitIcons.auction,
    iconName: "auction",
    text: "Tham gia đấu giá bất động sản.",
    number: "04",
  },
  {
    icon: benefitIcons.smile,
    iconName: "smile",
    text: "Quản lý quá trình bán hàng cho đến khi hoàn tất.",
    number: "05",
  },
  {
    icon: benefitIcons.objective,
    iconName: "objective",
    text: "Cung cấp lời khuyên và hỗ trợ khách quan.",
    number: "06",
  },
  {
    icon: benefitIcons.home,
    iconName: "home",
    text: "Truy cập cơ sở dữ liệu độc quyền và các bất động sản không công khai.",
    number: "07",
  },
  {
    icon: benefitIcons.user,
    iconName: "user",
    text: "Đóng vai trò là đại diện duy nhất của bạn, loại bỏ việc phải làm việc với nhiều môi giới.",
    number: "08",
  },
  {
    icon: benefitIcons.search,
    iconName: "search",
    text: "Tham dự các buổi kiểm tra nhà thay bạn.",
    number: "09",
  },
];
