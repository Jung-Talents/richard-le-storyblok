import googleLogo from "public/icon/homepage/google-logo.svg";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import Link from "next/link";

const ReviewOnGoogleButton = () => {
  const { t } = useLanguage();
  const { googleReview } = t("testimonialItems")[0];
  return (
    <div>
      <Link
        href={"https://g.co/kgs/hQwwsXv"}
        target="_blank"
        className="relative border border-D9D9D9 bg-white text-body text-141414 rounded-[4px] py-3 pl-4 pr-12"
      >
        {googleReview}
        <Image
          className="absolute -translate-y-1/2 top-1/2 right-4"
          src={googleLogo}
          alt="Google Logo"
        />
      </Link>
    </div>
  );
};

export default ReviewOnGoogleButton;
