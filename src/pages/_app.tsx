import Navbar from "@/components/Navbar";
import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { Be_Vietnam_Pro } from "next/font/google";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import Footer from "@/components/Footer";
import dynamic from "next/dynamic";
import StoryblokProvider from "@/components/StoryblokProvider";

const DynamicLanguageProvider = dynamic(
  () => import("@/context/LanguageProviderWrapper"),
  {
    ssr: false,
  }
);

const inter = Be_Vietnam_Pro({
  subsets: ["vietnamese"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export default function App({ Component, pageProps }: AppProps) {
  return (
    <StoryblokProvider>
      <DynamicLanguageProvider>
        <main className={inter.className}>
          <GoogleAnalytics
            GA_MEASUREMENT_ID={process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || ""}
          />
          <Navbar />
          {/* <GoogleReCaptchaProvider
            reCaptchaKey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY ?? ""}
          > */}
          <Component {...pageProps} />
          {/* </GoogleReCaptchaProvider> */}
          <Footer />
        </main>
      </DynamicLanguageProvider>
    </StoryblokProvider>
  );
}
