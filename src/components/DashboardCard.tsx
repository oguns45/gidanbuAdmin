import React from "react";

interface Props {
  title: string;
  value: string;
  subText?: string;
}

const DashboardCard: React.FC<Props> = ({ title, value, subText }) => {
  return (
    <div className="card p-3 shadow-sm">
      <h6>{title}</h6>
      <h4 className="fw-bold">{value}</h4>
      {subText && <small className="text-muted">{subText}</small>}
    </div>
  );
};

export default DashboardCard;
