import AccordionItem from "@/components/AccordionItem";
import { FaqComponentProps } from "@/interfaces/Resource&Faq";

const Faq = ({ faqs, title }: FaqComponentProps) => {
  return (
    <div className="px-[10px] mb-10 lg:flex lg:mt-[150px] lg:gap-6">
      {/* Header Section */}
      <div className="lg:w-48 xl:ml-16 lg:sticky top-10 h-max">
        <h5 className="container text-h5 lg:text-h4 text-141414 mt-10 lg:mt-0 mb-6">
          {title}
        </h5>
      </div>

      {/* FAQ Content Section */}
      <div className="container lg:max-w-[845px] lg:mx-auto">
        {faqs.map((faq, index) => (
          <div key={index}>
            <hr />
            <AccordionItem title={faq.title} isExpand={index == 0}>
              {faq.children}
            </AccordionItem>
          </div>
        ))}
        <hr />
      </div>
    </div>
  );
};

export default Faq;
