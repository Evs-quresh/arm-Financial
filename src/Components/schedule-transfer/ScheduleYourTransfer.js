import { Input, DatePicker, Switch } from "antd";
import scheduleIcon from ".././../assets/icons/schedule-icon.png";
import MainLayout from "../../layout/MainLayout";
import swiftIcon from "../../assets/temp-icons/swift-icon.png";
import fedwireIcon from "../../assets/temp-icons/fedwire.png";
import {
  Navbar,
  Select,
  ToggleButton,
  Button2,
  Radio,
  Button1,
  TagInput,
} from "../index";
import plusIcon from "../../assets/icons/plus.png";
import plusIconWhite from "../../assets/icons/plus-circle-white.png";
import { Link, useNavigate } from "react-router-dom";
import searchIcon from "../../assets/icons/search-icon.png";
import { useState } from "react";

import infoIcon from "../../assets/icons/info-icon.png";

const ScheduleYourTransfer = () => {
  const [isChecked, setIsChecked] = useState(true);
  const [selectedCard, setSelectedCard] = useState({
    cardInfo: {},
  });
  const navigate = useNavigate();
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
      <MainLayout expand={false}>
        <div>
          <Navbar NavName={"Schedule Transfer"} />

          <div className="container mt-5">
            <div className="d-flex  flex-column gap-2">
              <Select
                defaultValue="Samran Habib-AUD_****45"
                selectStyle={{ width: "22%" }}
                className="bg-light rounded-5"
                popupClassName="bg-White"
              />
              <div className="d-flex  justify-content-between flex-wrap gap-3">
                <div className="d-flex gap-3 align-items-center justify-content-between justify-content-md-start">
                  <span className="fs-5  fw-medium">New Schedule Transfer</span>
                  <Select
                    defaultValue="From template"
                    className="rounded-pill w-auto "
                  />
                </div>

                <div className="d-flex  gap-3 align-items-center flex-wrap flex-md-nowrap justify-content-center justify-content-md-start">
                  <p className="p-0 m-0 fs14px">
                    Available balance:{" "}
                    <span
                      className="fs-6 fw-medium"
                      style={{ color: "#1bbb6b" }}
                    >
                      2873 AUD
                    </span>
                  </p>

                  <Button2
                    buttonName={"Add Funds"}
                    className={"btn-outline-success"}
                    divClassName={"gap-1"}
                    icon={<img src={plusIcon} alt="add" />}
                    onClick={() => navigate("/add-funds")}
                  />
                  <Select
                    defaultValue="Quick Actions"
                    className="bg-black text-white rounded-5 change-down-icon-white"
                    popupClassName="bg-white text-black"
                    selectStyle={{ width: "150px" }}
                  />
                </div>
              </div>
            </div>

            <div className="row p-3 mt-3 mx-2 justify-content-between rounded-3 border">
              <div className="d-flex align-items-center justify-content-center">
                <ToggleButton
                  defaultValue={"Bill Payment"}
                  options={[
                    "Local Payment",
                    "Bill Payment",
                    "International Payment",
                  ]}
                />
              </div>

              <div className="col-lg-5 p-3">
                <div className="d-flex flex-column gap-3">
                  <span className="fs-5 fw-medium">Schedule Transfer</span>

                  <div className="d-flex flex-column gap-2">
                    <div className="d-flex justify-content-between align-items-center">
                      <label className="fs12px">Select Recipient</label>
                      <Button2
                        icon={<img src={plusIconWhite} alt="add" />}
                        buttonName={"New Recipients"}
                        className={"btn-dark px-2 py-1"}
                        divClassName={"fs14px gap-2"}
                        onClick={() => navigate("/add-recipient")}
                      />
                    </div>

                    <Input
                      prefix={<img src={searchIcon} alt="search" />}
                      placeholder="Search recipients"
                      className="p-3"
                    />
                  </div>

                  <div className="d-flex flex-column gap-2">
                    <div className="d-flex gap-3 ">
                      <div className="w-75">
                        <label className="fs12px">You send</label>
                        <Input
                          className="p-3 w-100"
                          placeholder="5000"
                          value={"$22"}
                        />
                      </div>
                      <div>
                        <label className="fs12px">Currency</label>
                        <Select
                          defaultValue="AUD"
                          className="p-3 "
                          selectStyle={{ width: "100%" }}
                        />
                      </div>
                    </div>
                    <span
                      className="fs12px fw-medium"
                      style={{ color: "#7D7D7D" }}
                    >
                      Available balance :{" "}
                      <span className="text-black">$2873 AUD</span>
                    </span>
                  </div>

                  <div className="d-flex flex-column gap-2">
                    <label className="fs12px">Transfer to</label>
                    <Select defaultValue="Australia" className="p-3" />
                  </div>

                  <div className=" d-flex flex-column gap-2">
                    <span className="fs12px">Recipients type</span>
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
                          className={`d-flex justify-content-between transfer-method-card rounded-3 ${
                            key === selectedCard.key
                              ? "selected-card"
                              : "border"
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
                      <img
                        src={infoIcon}
                        alt="info"
                        className="align-self-start"
                      />
                      <span
                        className="fs12px fw-medium"
                        style={{ color: "#7D7D7D" }}
                      >
                        You pay the outgoing transfer fees and the recipients
                        pays the and receiving bank fees
                      </span>
                    </div>
                  </div>

                  <div className="d-flex flex-column gap-2">
                    <div className="d-flex gap-3 ">
                      <div className="w-75">
                        <label className="fs12px">Recipients get</label>
                        <Input
                          className="p-3 w-100"
                          placeholder="5000"
                          value={"$8.28"}
                        />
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
                  </div>

                  <div className="d-flex flex-column gap-3 ">
                    <div className="d-flex justify-content-between align-items-center">
                      <div className="d-flex gap-3 align-items-center">
                        <img src={scheduleIcon} alt="schedule" />
                        <div className="d-flex flex-column">
                          <span className="fw-medium">Schedule</span>
                          <span
                            className="fs12px fw-medium"
                            style={{ color: "#7D7D7D" }}
                          >
                            or set up recurring transfer
                          </span>
                        </div>
                      </div>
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

              <div className="col-lg-6 p-3">
                <div className="d-flex flex-column gap-3">
                  <span className="fs-5 fw-medium"> Transfer Details</span>

                  <div className="d-flex flex-column gap-2">
                    <label className="fs12px">Purpose</label>
                    <Select defaultValue="Select purpose" className="p-3" />
                    <span className="fs12px" style={{ color: "#7D7D7D" }}>
                      Please Specify purpose to ensure timely dispatch of
                      transfer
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
                      We won't send this to recipient. It needs to be district
                      over the last 7 days
                    </span>
                  </div>

                  <div className="d-flex flex-column gap-2 mt-4">
                    <span className="fs-5 fw-bold">Additional Details</span>
                    <div className="d-flex flex-column gap-2 mt-4">
                      <label className="fs12px ">Category</label>
                      <Select
                        defaultValue="Choose Category"
                        className="rounded-2 p-3"
                      />
                    </div>
                    <div className="d-flex flex-column gap-2 mt-4">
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
                </div>
              </div>

              <div className="d-flex justify-content-md-end p-2 align-items-center flex-wrap justify-content-center gap-3">
                <Button1
                  buttonName={"Create as Template "}
                  className={"border fs14px"}
                />
                <Button1
                  buttonName={"Save as Draft"}
                  className={"btn-outline-success fs14px"}
                />
                <Link to={"/schedule-transfer-review"}>
                  <Button1
                    buttonName={"Continue"}
                    className="btn-dark fs14px "
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </MainLayout>
    </>
  );
};

export default ScheduleYourTransfer;
