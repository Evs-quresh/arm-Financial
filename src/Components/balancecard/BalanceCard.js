import { useNavigate } from "react-router-dom";
import { ProgressBar } from "../index";
import { SmallUpArrow } from "../svg-organizer/SvgOrganizer";

const BalanceCard = ({ cardData }) => {
  const navigate = useNavigate();
  return (
    <>
      <div
        className="card rounded-4 cursor-pointer"
        style={{ minWidth: "16.9rem" }}
        onClick={() => navigate("/wallet")}
      >
        <div className="card-body">
          <div className="d-flex flex-column gap-4">
            <div className="d-flex gap-3 align-item-center">
              <div className="align-self-center ">
                <img
                  src={cardData.flagIcon}
                  className="rounded-circle"
                  style={{ objectFit: "cover" }}
                  alt=""
                />
              </div>
              <div className="d-flex flex-column gap-1">
                <span style={{ fontSize: "14px", color: "#000" }}>
                  {cardData.curenncyName}
                </span>
                <span className="fs-5">{cardData.amount1}</span>
              </div>
            </div>
            <div className="d-flex justify-content-between">
              <div className="d-flex gap-2">
                <span className="fw-medium">{cardData.amount2}</span>
                <div
                  className="d-flex gap-1 align-items-center fs-6"
                  style={{ color: "#1BBB6B" }}
                >
                  <span>
                    <SmallUpArrow />
                  </span>
                  <span>{cardData.percentage1}</span>
                </div>
              </div>

              <div className="d-flex gap-1 align-items-center">
                <div className="align-self-center">
                  <ProgressBar
                    type="circle"
                    size={18}
                    strokeColor="#0E2C24"
                    strokeWidth={16}
                    percent={cardData.percentage2}
                  />
                </div>

                <span>{cardData.percentage2}%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default BalanceCard;
