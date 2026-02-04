import { Radio, Select, Button1, TagInput } from "../../../index";
import { Input, DatePicker } from "antd";
import { useState } from "react";
import swiftIcon from "../../../../assets/temp-icons/swift-icon.png";
import fedwireIcon from "../../../../assets/temp-icons/fedwire.png";
import infoIcon from "../../../../assets/icons/info-icon.png";

import RecipientsInformation from "./RecipientsInformation";
import InternationalFundReview from "./InternationalFundReview";

const InternationalFundTransfer = () => {
  const [index, setIndex] = useState(0);

  const [selectedCard, setSelectedCard] = useState({
    cardInfo: {},
  });
  const tranferMethodOptions = [
    {
      icon: swiftIcon,
      name: "SWIFT",
    },
    {
      icon: fedwireIcon,
      name: "Fedwire",
    },
    {
      icon: fedwireIcon,
      name: "Fedwire",
    },
    {
      icon: fedwireIcon,
      name: "Fedwire",
    },
  ];

  // Temporary Functionality
  const onCardSelect = (key) => {
    setSelectedCard({ key: key, cardInfo: tranferMethodOptions[key] });
  };
  return (
    <>
      {index === 0 ? (
        <>
          <div className="col-lg-5 p-3">
            <div className="d-flex flex-column gap-3">
              <span className="fs-5 fw-medium">International Transfer</span>

              <div className="d-flex flex-column gap-2">
                <div className="d-flex gap-3 ">
                  <div className=" d-flex flex-column gap-2 w-75">
                    <label className="fs12px">You send</label>
                    <Input
                      className="p-3 w-100"
                      placeholder="5000"
                      value={"$22"}
                    />
                  </div>
                  <div className="d-flex flex-column gap-2">
                    <label className="fs12px">Currency</label>
                    <Select
                      defaultValue="AUD"
                      className="p-3 "
                      selectStyle={{ width: "100%" }}
                    />
                  </div>
                </div>
              </div>

              <div className="d-flex flex-column gap-2">
                <label className="fs12px">Transfer to</label>
                <Select defaultValue="Australia" className="p-3" />
              </div>

              <div className=" d-flex flex-column gap-2">
                <span className="fs12px">Recipients Type</span>
                <div className="d-flex justify-content-between  ">
                  <div className="d-flex gap-2 align-items-center w-50">
                    <Radio
                      name={"account-type"}
                      accentColor={"green"}
                      height={"20px"}
                      width={"20px"}
                    />
                    <span className="fs14px">Business</span>
                  </div>
                  <div className="d-flex gap-2 align-items-center w-50 justify-content-end justify-content-md-start">
                    <Radio
                      name={"account-type"}
                      accentColor={"green"}
                      height={"20px"}
                      width={"20px"}
                    />
                    <span className="fs14px">Individual</span>
                  </div>
                </div>
              </div>

              <div className="d-flex flex-column gap-2">
                <span className="fs12px" style={{ color: "#7D7D7D" }}>
                  Transfer method
                </span>
                <div className="d-flex flex-wrap gap-2">
                  {tranferMethodOptions.map(({ name, icon }, key) => (
                    <div
                      className={`d-flex justify-content-between transfer-method-card  rounded-3 ${
                        key === selectedCard.key ? "selected-card" : "border"
                      }  p-3`}
                    >
                      <div className="d-flex gap-2 align-items-center">
                        <img src={icon} alt="icon" width={25} />
                        <span className="fs14px fw-medium">{name}</span>
                      </div>
                      <Radio
                        height={"px"}
                        width={"24px"}
                        accentColor={"green"}
                        name={"transfer-method"}
                        onClick={() => onCardSelect(key)}
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="d-flex flex-column gap-2">
                <Select defaultValue="Fees are Shared" className="p-3" />
                <div className="d-flex gap-2 align-items-center">
                  <img src={infoIcon} alt="info" className="align-self-start" />
                  <span className="fs12px" style={{ color: "#7D7D7D" }}>
                    You pay the outgoing transfer fees and the recipients pays
                    the and receiving bank fees
                  </span>
                </div>
              </div>

              <div className="d-flex flex-column gap-2">
                <div className="d-flex gap-3 ">
                  <div className="d-flex flex-column gap-2 w-75">
                    <label className="fs12px">Recipients get</label>
                    <Input
                      className="p-3 w-100"
                      placeholder="5000"
                      value={"$8.28"}
                    />
                  </div>
                  <div className="d-flex flex-column gap-2">
                    <label className="fs12px">Currency</label>
                    <Select
                      defaultValue="USD"
                      className="p-3 "
                      selectStyle={{ width: "100%" }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-6 p-3">
            <div className="d-flex flex-column gap-3">
              <span className="fs-5 fw-medium"> Transfer Details</span>

              <div className="d-flex flex-column gap-2">
                <label className="fs12px">Transfer date</label>
                <DatePicker placeholder={"January 26,2022"} className="p-3" />
                <span className="fs12px" style={{ color: "#7D7D7D" }}>
                  Swift Transfer usually arrive within 0-3 business days of this
                  date
                </span>
              </div>

              <div className="d-flex flex-column gap-2">
                <label className="fs12px">Purpose</label>
                <Select defaultValue="Select purpose" className="p-3" />
                <span className="fs12px" style={{ color: "#7D7D7D" }}>
                  Please Specify purpose to ensure timely dispatch of transfer
                </span>
              </div>

              <div className="d-flex flex-column gap-2">
                <label className="fs12px">Transfer reference</label>
                <Input
                  placeholder="Payment for invoice #983263"
                  className="p-3"
                />
                <span className="fs12px" style={{ color: "#7D7D7D" }}>
                  Displayed on recipient's bank statement
                </span>
              </div>

              <div className="d-flex flex-column gap-2">
                <label className="fs12px">
                  Internal reference{" "}
                  <span style={{ color: "#7D7D7D" }}>(Optional)</span>
                </label>
                <Input placeholder="Job no #293736" className="p-3" />
                <span className="fs12px" style={{ color: "#7D7D7D" }}>
                  We won't send this to recipient. It needs to be district over
                  the last 7 days
                </span>
              </div>

              <div className="d-flex flex-column gap-2 ">
                <label className="fs12px ">Category</label>
                <Select
                  defaultValue="Choose Category"
                  className="rounded-2 p-3"
                />
              </div>

              <div className="d-flex flex-column gap-2 ">
                <label className="fs12px ">Tags</label>
                <TagInput
                  className="border py-3 "
                  inputBgColor="transparent"
                  tagColor="#1bbb6b"
                  tagTextColor="#000"
                  limit={10}
                  placeholder="Add up to 10 Tags"
                />
              </div>
            </div>
          </div>

          <div className="d-flex justify-content-md-end justify-content-between p-2 gap-3">
            <Button1
              buttonName={"Save as Draft"}
              className={"btn-outline-success"}
            />

            <Button1
              buttonName={"Continue"}
              className="btn-dark "
              onClick={() => setIndex(1)}
            />
          </div>
        </>
      ) : index === 1 ? (
        <RecipientsInformation onClick={setIndex} />
      ) : (
        <InternationalFundReview onClick={setIndex} />
      )}
    </>
  );
};

export default InternationalFundTransfer;
