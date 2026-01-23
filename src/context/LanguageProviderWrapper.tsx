import { LanguageProvider } from "@/context/LanguageContext";

const LanguageProviderWrapper = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  return <LanguageProvider>{children}</LanguageProvider>;
};

export default LanguageProviderWrapper;
