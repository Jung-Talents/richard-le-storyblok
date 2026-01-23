import Image from "next/image";
import { MyJourneyCardProps } from "@/interfaces/AboutUsPage";

interface ExtendedJourneyCardProps extends MyJourneyCardProps {
  isRevealed: boolean;
}

const MyJourneyCard: React.FC<ExtendedJourneyCardProps> = ({
  companyName,
  occupation,
  companyLogo,
  isRevealed,
}) => {
  return (
    <div
      className={`h-[349px] w-[234px] grid gap-0 content-start grid-rows-[auto,1fr] 
        transition duration-1000 ease-in-out transform 
        ${isRevealed ? "opacity-100 scale-100" : "opacity-100 scale-100"}`}
    >
      {/* Horizontal line */}
      <div className="min-w-full h-7 bg-transparent relative grid place-items-center">
        <hr className="w-full h-px bg-BFBFBF border-0 z-10" />
        <div
          className={`${
            isRevealed ? "opacity-100 scale-100" : "opacity-0 scale-90"
          } z-20 rounded-full w-7 h-7 border-[3px] border-D9D9D9 bg-transparent absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 transition-all duration-1000 ease-in-out`}
        ></div>
        <div
          className={`z-30 rounded-full ${
            isRevealed ? "bg-595959" : "bg-D9D9D9"
          } w-3 h-3 absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 transition-all duration-1000 ease-in-out`}
        ></div>
      </div>

      {/* Company info */}
      <div className="min-w-full px-4 pb-6 row-span-auto grid place-items-center">
        {isRevealed ? (
          <article className="grid gap-2 text-left">
            <h6 className="text-h6 text-35526F transition-all duration-1000">
              {companyName}
            </h6>
            <p className="text-subtext text-595959 transition-all duration-1000">
              {occupation}
            </p>
          </article>
        ) : (
          <article className="grid gap-2 text-left">
            <h6 className="text-h6 text-transparent transition-all duration-1000">
              {companyName}
            </h6>
            <p className="text-subtext text-transparent transition-all duration-1000">
              {occupation}
            </p>
          </article>
        )}

        {/* Company logo */}
        <div className="relative w-[190px] h-[179px] flex justify-center items-start overflow-hidden">
          <Image
            src={companyLogo}
            width={250}
            height={250}
            alt={`${companyName} logo`}
            className={`object-contain transition-all duration-1000 ease-in-out 
              ${isRevealed ? "scale-100 opacity-100" : "scale-90 opacity-0"} 
              absolute top-0 left-1/2 transform -translate-x-1/2`}
          />
        </div>
      </div>
    </div>
  );
};

export default MyJourneyCard;
