import React from "react";

interface StatisticsTitleProps {
  title: string;
}

export const StatisticsTitle = ({ title }: StatisticsTitleProps) => {
  return (
    <h2 className="text-2xl text-dark-sapphire font-semibold text-center mb-5">
      {title}
    </h2>
  );
};
