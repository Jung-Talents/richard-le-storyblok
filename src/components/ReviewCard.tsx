import { useState } from "react";
import { createPortal } from "react-dom";
import { ReviewRating } from "./ReviewRating";
import { Review } from "@/interfaces/testimonial";

interface ReviewCardProps {
  review: Review;
}

export const ReviewCard = ({ review }: ReviewCardProps) => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleOpenDialog = () => setIsDialogOpen(true);
  const handleCloseDialog = () => setIsDialogOpen(false);

  return (
    <>
      {/* Review Card */}
      <div className={`flex flex-col gap-6 w-[270px]`}>
        <div>
          <ReviewRating rating={review.rating} />
        </div>
        <div>
          <p className="mb-4 text-h6 text-1F1F1F line-clamp-1">
            {review.title}
          </p>
          <p
            className={`text-body-light text-8C8C8C text-wrap min-h-[84px] line-clamp-4`}
          >
            {review.content}
          </p>
          <button
            onClick={handleOpenDialog}
            className="text-blue-500 underline mt-2 text-sm hover:text-blue-700 transition-colors"
          >
            View More
          </button>
        </div>
        <div>
          <p className="text-body-bold lg:text-body-medium text-1F1F1F line-clamp-1">
            {review.userName}
          </p>
        </div>
      </div>

      {/* Dialog for Full View */}
      {isDialogOpen &&
        createPortal(
          <div
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
            onClick={handleCloseDialog}
          >
            <div
              className="bg-white rounded-lg shadow-lg p-6 w-[90%] max-w-lg"
              onClick={(e) => e.stopPropagation()} // Prevent dialog close on content click
            >
              <h2 className="text-h6 text-1F1F1F mb-4">{review.title}</h2>
              <p className="text-body text-8C8C8C mb-4">{review.content}</p>
              <p className="text-body-bold text-1F1F1F">{review.userName}</p>
              <button
                onClick={handleCloseDialog}
                className="mt-4 px-4 py-2 float-right bg-secondary text-white rounded hover:bg-secondary/75 transition-colors"
              >
                Close
              </button>
            </div>
          </div>,
          document.body // Render dialog at the root of the DOM
        )}
    </>
  );
};
