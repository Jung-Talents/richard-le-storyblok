import React from "react";
import star from "public/icon/homepage/star.svg";
import starEmpty from "public/icon/homepage/star-empty.svg";
import Image from "next/image";

interface ReviewRatingProps {
  rating: number;
}

export const ReviewRating = ({ rating }: ReviewRatingProps) => {
  let starArr = [];
  const className = "h-5 w-5";
  for (let index = 0; index < rating; index++) {
    starArr.push(<Image className={className} src={star} key={index} alt="star" />);
  }
  for (let index = 5; index > rating; index--) {
    starArr.push(<Image className={className} src={starEmpty} key={index} alt="star" />);
  }
  return <span className="flex gap-[6px]">{starArr}</span>;
};
