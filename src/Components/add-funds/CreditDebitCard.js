import { Select, Button1, Button2, Radio, TagInput } from "../index";
import plusIcon from "../../assets/icons/plus-circle-white.png";
import mastercardIcon from "../../assets/images/mastercard.png";
import visacardIcon from "../../assets/images/visa.png";
import americanexpresscardIcon from "../../assets/images/american_express.png";
import { DatePicker, Input, Switch } from "antd";
import { useState } from "react";

const CreditDebitCard = () => {
  const [isChecked, setIsChecked] = useState(true);
  const [selectedCard, setSelectedCard] = useState({
    cardInfo: {},
  });
  const cardOptions = [
    {
      cardIcon: mastercardIcon,
      cardName: "Mastercard",
      cardNumber: "**********3451",
    },
    {
      cardIcon: visacardIcon,
      cardName: "Visa",
      cardNumber: "**********3451",
    },
    {
      cardIcon: americanexpresscardIcon,
      cardName: "American Express",
      cardNumber: "**********3451",
    },
    {
      cardIcon: mastercardIcon,
      cardName: "Mastercard",
      cardNumber: "**********3451",
    },
  ];

  const processDetails = [
    {
      name: "Transfer fee",
      detail: "10 AUD",
    },
    {
      name: "Speed",
      detail: "0-1 day",
    },
    {
      name: "Transfer limit",
      detail: "No limit",
    },
  ];

  // Temporary Functionality
  const onCardSelect = (key) => {
    setSelectedCard({ key: key, cardInfo: cardOptions[key] });
  };
  return (
    <>
      <div className="col-lg-5 mb-5  p-3">
        <span className="fs-5 fw-bold">Add Funds Via Credit/Debit Card</span>
        <div className="d-flex flex-column mt-4 gap-2">
          <span className="fs14px">Currency to Top Up</span>
          <Select defaultValue="Austrailian Dollar" className="rounded-2 p-3" />
        </div>

        <div className="d-flex flex-column mt-2">
          <div className="d-flex gap-3 ">
            <div className="w-75">
              <label className="fs12px">Amount</label>
              <Input className="p-3 w-100" placeholder="5000" value={5000} />
            </div>
            <div>
              <label className="fs12px">Currency</label>
              <Select
                defaultValue="USD"
                className="p-3 "
                selectStyle={{ width: "100%" }}
              />
            </div>
          </div>

          <div className="d-flex flex-column gap-3 mt-5">
            <div className="d-flex justify-content-between align-items-center">
              <span className="fs-5 fw-bold">
                Schedule or set recurring transfer
              </span>
              <Switch checked={isChecked} onClick={setIsChecked} />
            </div>
            <div className="d-flex flex-column gap-2">
              <label className="fs12px">Date</label>
              <DatePicker className="p-3" disabled={!isChecked} />
            </div>
            <div className="d-flex flex-column gap-2">
              <label className="fs12px">Repeat</label>
              <DatePicker className="p-3" disabled={!isChecked} />
            </div>
            <div className="d-flex flex-column gap-2">
              <label className="fs12px">End date</label>
              <DatePicker className="p-3" disabled={!isChecked} />
            </div>
          </div>
        </div>
      </div>

      <div className="col-lg-6 mb-5  p-3">
        <div className="d-flex flex-column ">
          <span className="fs-5 fw-bold">Additional Details</span>
          <div className="d-flex flex-column gap-1 mt-4">
            <label className="fs12px ">Category</label>
            <Select defaultValue="Choose Category" className="rounded-2 p-3" />
          </div>
          <div className="d-flex flex-column gap-1 mt-3">
            <label className="fs12px ">Tags</label>
            <TagInput
              className="border py-3"
              inputBgColor="transparent"
              tagColor="#1bbb6b"
              tagTextColor="#000"
              limit={10}
              placeholder="Add up to 10 Tags"
            />
          </div>
        </div>

        <div className="d-flex flex-column gap-3 mt-5">
          <div className="d-flex justify-content-between  align-items-center">
            <span className="fs-5 fw-bold">Process Payment</span>
            <Button2
              icon={<img src={plusIcon} alt="add" />}
              buttonName={"New Card"}
              className={"btn-dark p-1 px-3"}
              divClassName={"gap-2 "}
            />
          </div>
          <span className="fs12px" style={{ color: "#7D7D7D" }}>
            Payment method
          </span>

          <div className="d-flex flex-wrap gap-2 ">
            {cardOptions.map((card, key) => (
              <div
                className={`d-flex align-items-center  justify-content-between p-3 rounded-2 payment-method-card ${
                  key === selectedCard.key ? "selected-card" : "border"
                }`}
              >
                <div className="d-flex align-items-center gap-2">
                  <img src={card.cardIcon} alt={card.cardName} />
                  <div className="d-flex flex-column">
                    <span className="fs14px" style={{ color: "#636363" }}>
                      {card.cardName}
                    </span>
                    <span className=" fw-medium" style={{ color: "#161616" }}>
                      {card.cardNumber}
                    </span>
                  </div>
                </div>

                <Radio
                  height={"24px"}
                  width={"24px"}
                  accentColor={"green"}
                  name={"card"}
                  onClick={() => onCardSelect(key)}
                />
              </div>
            ))}
          </div>

          <div
            className="d-flex justify-content-around p-3 rounded-3"
            style={{ backgroundColor: "#F7F7F7" }}
          >
            {processDetails.map(({ name, detail }) => (
              <div className="d-flex flex-column gap-2">
                <span className="fs12px" style={{ color: "#7D7D7D" }}>
                  {name}
                </span>
                <span className="fw-medium">{detail}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="d-flex justify-content-end p-2 gap-3">
        <Button1 buttonName={"Previous"} className={"border"} />
        <Button1
          buttonName={"Save as Draft"}
          className={"btn-outline-success"}
        />
        <Button1 buttonName={"Continue"} className="btn-dark " />
      </div>
    </>
  );
};

export default CreditDebitCard;
