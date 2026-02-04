import { Select, Button2, Radio, Button1 } from "../index";
import { Input, DatePicker } from "antd";
import plusIcon from "../../assets/icons/plus-circle-white.png";
import refreshIcon from "../../assets/icons/refresh-icon.png";
import downIcon from "../../assets/icons/chevron-down.png";
import { useState } from "react";
import icon from "../../assets/icons/Ellipse 81.png";
import swiftIcon from "../../assets/temp-icons/swift-icon.png";
import fedwireIcon from "../../assets/temp-icons/fedwire.png";
import infoIcon from "../../assets/icons/info-icon.png";
import ExistingRecipientReview from "./ExistingRecipientReview";
import { useNavigate } from "react-router-dom";

const ExistingRecipient = () => {
  const [selectedCard, setSelectedCard] = useState({
    cardInfo: {},
  });

  const [index, setIndex] = useState(0);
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

  const navigate = useNavigate();

  return (
    <>
      {index === 0 ? (
        <div className="row p-3 mt-3 mx-2 justify-content-between rounded-3 border">
          <div className="d-flex align-items-center justify-content-end mb-2">
            <div className="d-flex flex-column gap-1">
              <div className="d-flex align-items-center gap-1">
                <span className="fs12px" style={{ color: "#7D7D7D" }}>
                  Exchange rate
                </span>
                {/* Vertical Line */}
                <span
                  style={{ color: "#7D7D7D" }}
                  className="d-flex fs12px align-items-center justify-content-center"
                >
                  |
                </span>
                <span className="fs12px" style={{ color: "#7D7D7D" }}>
                  Today at 1.56 Pm
                </span>
                <img
                  src={refreshIcon}
                  alt="refresh"
                  className="cursor-pointer"
                />
              </div>
              <div className="d-flex align-items-center gap-1 justify-content-end">
                <span className="fs14px fw-semibold">
                  1 AUD = <span style={{ color: "#1bbb6b" }}>0.690124 USD</span>
                </span>
                <img src={downIcon} alt="down" className="cursor-pointer" />
              </div>
            </div>
          </div>

          <div className="col-lg-5 p-3">
            <div className="d-flex flex-column gap-3">
              <div className="d-flex justify-content-between align-items-center">
                <span className="fs-5 fw-medium">Recipients</span>
                <Button2
                  icon={<img src={plusIcon} alt="add" />}
                  buttonName={"Add a Recipients"}
                  className={"btn-dark px-2 py-1"}
                  divClassName={"fs14px gap-2"}
                  onClick={() => navigate("/add-recipient")}
                />
              </div>

              {/* Temporary */}
              <div className="d-flex justify-content-between align-items-center mt-2 border p-3 rounded-2">
                <div className="d-flex gap-2 align-items-center">
                  <img src={icon} alt="logo" />
                  <div className="d-flex flex-column ">
                    <span className="fw-medium">
                      ID Analyzer - Sopohos Partner
                    </span>
                    <span
                      className="fs14px fw-medium"
                      style={{ color: "#636363" }}
                    >
                      Paksitan . USD . Swift{" "}
                      <span className="text-black">****9563</span>
                    </span>
                  </div>
                </div>

                <img src={downIcon} alt="down-icon" width={20} height={20} />
              </div>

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
                <span className="fs12px" style={{ color: "#7D7D7D" }}>
                  Transfer method
                </span>
                <div className="d-flex flex-wrap gap-2">
                  {tranferMethodOptions.map(({ name, icon }, key) => (
                    <div
                      className={`d-flex rounded-3 justify-content-between transfer-method-card ${
                        key === selectedCard.key ? "selected-card" : "border"
                      }  p-3`}
                    >
                      <div className="d-flex gap-2 align-items-center">
                        <img src={icon} alt="icon" width={25} />
                        <span className="fs14px fw-medium">{name}</span>
                      </div>
                      <Radio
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
                <div className="d-flex gap-1 align-items-center">
                  <img src={infoIcon} alt="info" />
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
            </div>
          </div>

          <div className="d-flex justify-content-md-end  justify-content-between p-2 gap-3">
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
        </div>
      ) : (
        <ExistingRecipientReview onClick={setIndex} />
      )}
    </>
  );
};

export default ExistingRecipient;
