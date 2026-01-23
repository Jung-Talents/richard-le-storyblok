import ServicesPageFirstImage from "public/images/services_get_your_needs.png";
import ServicesPageSecondImage from "public/images/mobile_services_get_your_needs.png";
import ServicesClockIcon from "public/icon/Services/services-clock.svg";
import ServicesDollarIcon from "public/icon/Services/services-dollar.svg";
import ServicesSmileIcon from "public/icon/Services/services-smile.svg";
import settingIcon from "public/icon/Services/setting.svg";
import dollarIcon from "public/icon/Services/dollar.svg";
import conversationIcon from "public/icon/Services/conversation.svg";
import auctionIcon from "public/icon/Services/auction.png";
import smileIcon from "public/icon/Services/smile.svg";
import objectiveIcon from "public/icon/Services/objective.svg";
import homeIcon from "public/icon/Services/home.svg";
import userIcon from "public/icon/Services/user.svg";
import searchIcon from "public/icon/Services/search.svg";

const VI_SERVICES_TRANSLATIONS = {
  swiperData: [
    {
      title: "Liên Hệ Khách Hàng Ban Đầu",
      content:
        "Chúng tôi thu thập email, số điện thoại của bạn, và khu vực mà bạn muốn sinh sống hay đầu tư. Sau đó, chúng tôi sẽ gửi cho bạn một email với đầy đủ thông tin về dịch vụ.",
    },
    {
      title: "Tư Vấn",
      content:
        "Chúng tôi sắp xếp các cuộc gọi trực tiếp để thảo luận về ngân sách, bất động sản ưa thích và mục tiêu đầu tư của bạn.",
    },
    {
      title: "Tìm Kiếm Khu Vực & Bất Động Sản",
      content:
        "Chúng tôi xác định các khu vực hoạt động tốt nhất, chắt lọc và tìm kiếm các bất động sản phù hợp với tiêu chí của bạn.",
    },
    {
      title: "Đánh Giá & Báo Cáo",
      content:
        "Nhận báo cáo khu vực và bất động sản chi tiết, cùng với các bài đánh giá cần thiết của khu vực đấy.",
    },
    {
      title: "Kiểm Tra Bất Động Sản & Đàm Phán",
      content:
        "Chúng tôi thay bạn xem xét các bất động sản đạt chuẩn, hỗ trợ trong việc kiểm tra xây dựng và đàm phán.",
    },
  ],
  sideNavItems: [
    {
      href: "#services-page-get-your-needs",
      label: "Cách chúng tôi đáp ứng nhu cầu của bạn",
    },
    {
      href: "#services-page-worth",
      label: "Liệu có đáng để thuê môi giới mua nhà?",
    },
    { href: "#services-page-benefits", label: "Lợi ích" },
  ],
  servicesPageNeeds: {
    title: "Cách chúng tôi đáp ứng nhu cầu của bạn",
    desktopImage: ServicesPageFirstImage,
    mobileImage: ServicesPageSecondImage,
  },
  servicesPageWorth: {
    title: "Liệu Có Đáng Để Thuê Môi Giới Mua Nhà?",
  },
  frame: [
    {
      title: "Tiết Kiệm Thời Gian",
      content:
        "Tối ưu hóa tìm kiếm bất động sản của bạn với phương pháp có hệ thống, rút ngắn quá trình mua xuống dưới 60 ngày. Giảm bớt thời gian bỏ ra trong khi vẫn hưởng lợi từ việc tiếp cận nhanh chóng với thông tin thị trường.",
      icon: ServicesClockIcon,
    },
    {
      title: "Tiết Kiệm Tiền",
      content:
        "Tránh chi tiêu quá mức với sự hướng dẫn của chuyên gia, kỹ năng đàm phán và đánh giá bất động sản để tối đa hóa tiềm năng đầu tư của bạn.",
      icon: ServicesDollarIcon,
    },
    {
      title: "Giảm Stress",
      content:
        "Không phải lo khi chúng tôi trực tiếp quản lý mọi trao đổi với các đại lý, cung cấp lời khuyên độc lập và giúp bạn tránh được các vấn đề phức tạp liên quan đến đấu giá. Truy cập các bất động sản ngoài thị trường một cách dễ dàng.",
      icon: ServicesSmileIcon,
    },
  ],
  servicesPageSubscribe: {
    title: "Hãy Cập Nhật!",
    content:
      "Tham gia cộng đồng của chúng tôi ngay hôm nay để cập nhật các tin tức và xu hướng ngành mới nhất.",
    body: {
      inputLabel: "Nhập địa chỉ email",
      buttonText: "Đăng ký",
    },
  },
  servicesPageBenefits: {
    title: "Lợi Ích",
  },
  mobileServicesBenefits: [
    {
      icon: searchIcon,
      iconName: "search",
      text: "Tìm và lựa chọn các bất động sản đáp ứng tiêu chí của bạn.",
      number: "01",
    },
    {
      icon: dollarIcon,
      iconName: "dollar",
      text: "Nghiên cứu để xác định giá cả công bằng.",
      number: "02",
    },
    {
      icon: conversationIcon,
      iconName: "conversation",
      text: "Thay bạn đảm phán giá cả.",
      number: "03",
    },
    {
      icon: auctionIcon,
      iconName: "auction",
      text: "Đấu giá.",
      number: "04",
    },
    {
      icon: smileIcon,
      iconName: "smile",
      text: "Quản lý quá trình mua bán cho đến khi hoàn tất.",
      number: "05",
    },
    {
      icon: objectiveIcon,
      iconName: "objective",
      text: "Cung cấp lời khuyên và hỗ trợ khách quan.",
      number: "06",
    },
    {
      icon: homeIcon,
      iconName: "home",
      text: "Truy cập cơ sở dữ liệu độc quyền và các bất động sản ngoài thị trường.",
      number: "07",
    },
    {
      icon: userIcon,
      iconName: "user",
      text: "Làm đại diện duy nhất của bạn, loại bỏ khó khăc khi phải đối phó với nhiều đại lý.",
      number: "08",
    },
  ],
  desktopServicesBenefits: [
    {
      icon: settingIcon,
      iconName: "setting",
      text: "Tìm và lựa chọn các bất động sản đáp ứng tiêu chí của bạn.",
      number: "01",
    },
    {
      icon: dollarIcon,
      iconName: "dollar",
      text: "Nghiên cứu để xác định giá cả công bằng.",
      number: "02",
    },
    {
      icon: conversationIcon,
      iconName: "conversation",
      text: "Thay bạn đàm phán giá cả.",
      number: "03",
    },
    {
      icon: auctionIcon,
      iconName: "auction",
      text: "Đấu giá.",
      number: "04",
    },
    {
      icon: smileIcon,
      iconName: "smile",
      text: "Quản lý quá trình bán cho đến khi hoàn tất.",
      number: "05",
    },
    {
      icon: objectiveIcon,
      iconName: "objective",
      text: "Cung cấp lời khuyên và hỗ trợ khách quan.",
      number: "06",
    },
    {
      icon: homeIcon,
      iconName: "home",
      text: "Truy cập cơ sở dữ liệu độc quyền và các bất động sản ngoài thị trường.",
      number: "07",
    },
    {
      icon: userIcon,
      iconName: "user",
      text: "Làm đại diện duy nhất của bạn, loại bỏ khó khắn khi phải đối phó với nhiều đại lý.",
      number: "08",
    },
    {
      icon: searchIcon,
      iconName: "search",
      text: "Thay bạn tham dự các buổi kiểm tra nhà ở.",
      number: "09",
    },
  ],
};

export default VI_SERVICES_TRANSLATIONS;
