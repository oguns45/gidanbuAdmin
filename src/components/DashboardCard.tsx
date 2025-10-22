import React from "react";

interface Props {
  title: string;
  value: string;
  subText?: string;
}

const DashboardCard: React.FC<Props> = ({ title, value, subText }) => {
  return (
    <div
      className="card p-3 shadow-sm text-center text-md-start h-100"
      style={{
        borderRadius: "12px",
        transition: "transform 0.2s",
      }}
    >
      <h6 className="text-muted text-uppercase small mb-1">{title}</h6>
      <h4 className="fw-bold mb-1">{value}</h4>
      {subText && <small className="text-muted">{subText}</small>}
    </div>
  );
};

export default DashboardCard;

