import { Button1, Button2, Radio } from "../index";

import linkIcon from "../../assets/icons/link-icon.png";
import card from "../../assets/images/big-card.png";
import applePayIcon from "../../assets/icons/applepay-icon.png";
import googleIcon from "../../assets/icons/google-Icon.png";
import payIcon from "../../assets/icons/pay-Icon.png";
import darkCircleIcon from "../../assets/icons/darkcircle-icon.png";
import { useState } from "react";
import NewCard from "../../pages/NewCard";
import { useNavigate } from "react-router-dom";

const CreateNewCard = () => {
  const [selectedCard, setSelectedCard] = useState({});
  const navigate = useNavigate();

  const onCardSelect = (e) => {
    if (e.target.value === "companycard") {
      setSelectedCard({
        cardName: "Company Card",
        link: "/create-company-card",
      });
    } else if (e.target.value === "employeecard") {
      setSelectedCard({
        cardName: "Employee Card",
      });
    }
  };

  return (
    <>
      <NewCard>
        <div className="row mt-3 border rounded-2  p-3 ">
          <div className="d-flex justify-content-md-between justify-content-center gap-2 flex-wrap flex-md-nowrap">
            <span className="fs-5 fw-medium">Select Card Type</span>

            <Button2
              icon={<img src={linkIcon} alt="icon" />}
              before={false}
              buttonName={"Learn more abut our cards"}
              className={"btn-outline-success"}
              divClassName={"gap-2"}
            />
          </div>

          <div className="col-xl-6 mb-2  p-3  d-flex justify-content-center">
            <div
              className={`d-flex  flex-wrap flex-lg-nowrap cursor-pointer  align-items-center rounded-3 justify-content-between gap-4  p-4 ${
                selectedCard.cardName === "Company Card"
                  ? "selected-card"
                  : "border"
              }`}
              style={{ maxWidth: "520px", minHeight: "185px" }}
            >
              <div className="">
                <Radio
                  height={"24px"}
                  width={"24px"}
                  accentColor={"green"}
                  name={"card"}
                  value="companycard"
                  onClick={(e) => onCardSelect(e)}
                />
              </div>
              <div className="">
                <img src={card} alt="card" />
              </div>
              <div className="d-flex flex-column gap-1  ">
                <span className="fs-5 fw-semibold">Company card</span>
                <p className="m-0 p-0 fs12px" style={{ color: "#4A4A4A" }}>
                  Virtual cards for shared team purchases such as subscriptions
                  or office supplies.
                </p>
              </div>
            </div>
          </div>

          <div className="col-xl-6 mb-2  p-3 d-flex justify-content-center ">
            <div
              className={` d-flex flex-wrap  cursor-pointer flex-lg-nowrap align-items-center rounded-3 justify-content-between gap-4 border p-4 ${
                selectedCard.cardName === "Employee Card"
                  ? "selected-card"
                  : "border"
              }`}
              style={{ maxWidth: "520px", minHeight: "185px" }}
              value="employeecard"
              onClick={(e) => onCardSelect(e)}
            >
              <div className="">
                <Radio
                  height={"24px"}
                  width={"24px"}
                  accentColor={"green"}
                  name={"card"}
                  value="employeecard"
                  onClick={(e) => onCardSelect(e)}
                />
              </div>
              <div className=" ">
                <img src={card} alt="card" />
              </div>
              <div className="d-flex flex-column gap-1 ">
                <span className="fs-5 fw-semibold">Employee card</span>
                <span className="m-0 p-0 fs12px" style={{ color: "#4A4A4A" }}>
                  Virtual or physical cards for individua! employee purchases
                  such as travel or employee benefits.
                </span>
                <div className="d-flex align-items-center gap-3 ">
                  <div className="border rounded-3 px-3 py-1">
                    <img src={applePayIcon} alt="apple-pay" />
                  </div>
                  <div className="border rounded-3 px-3 py-2 d-flex gap-1 align-items-center">
                    <img src={googleIcon} alt="google" />
                    <img src={payIcon} alt="pay" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="px-3 py-0">
            <div
              className="rounded-4 d-flex gap-3  p-3  align-items-center"
              style={{ backgroundColor: "#F7F7F7" }}
            >
              <div className="align-self-start">
                <img src={darkCircleIcon} alt="circle" />
              </div>
              <div className="d-flex flex-column gap-1">
                <span className="fw-medium">
                  How does pricing on our cards work?
                </span>
                <span className="fs12px" style={{ color: "#4A4A4A" }}>
                  Company cards are always free. For employee cards, your Armdw
                  account will be charged $9.00 AUD per active cardholder per
                  month. If you have more than 50 cardholders, please contact
                  youraccount manager to discuss pricing.
                </span>
              </div>
            </div>
          </div>

          <div className="d-flex justify-content-md-end justify-content-center p-3 mt-3 gap-3">
            <Button1
              buttonName={"Continue"}
              className="btn-dark "
              onClick={() => navigate(selectedCard?.link)}
            />
          </div>
        </div>
      </NewCard>
    </>
  );
};

export default CreateNewCard;
