import MainLayout from "../../layout/MainLayout";
import { Navbar, Select, Button2, Button1, TagInput } from "../index";
import plusIcon from "../../assets/icons/plus.png";
import downIcon from "../../assets/icons/chevron-down.png";
import refreshIcon from "../../assets/icons/refresh-icon.png";
import australiaFlag from "../../assets/Austrailia.png";
import usaFlag from "../../assets/USA.png";
import warningIcon from "../../assets/icons/warning-icon.png";
import { DatePicker, Input, Switch } from "antd";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const NewConversion = () => {
  const [isChecked, setIsChecked] = useState(true);
  const navigate = useNavigate();
  return (
    <>
      <MainLayout expand={false}>
        <div>
          <Navbar NavName={"Convert"} />

          <div className="container mt-5">
            <div className="d-flex  flex-column gap-2">
              <Select
                defaultValue="Samran Habib-AUD_****45"
                selectStyle={{ width: "22%" }}
                className="bg-light rounded-5"
                popupClassName="bg-White"
              />
              <div className="d-flex  justify-content-md-between flex-wrap justify-content-center gap-2">
                <span className="fs-5 fw-semibold">Conversion</span>

                <div className="d-flex  gap-3 align-items-center flex-wrap justify-content-center justify-content-md-start">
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

            <div className="row mt-3 border rounded-2 justify-content-between p-3 ">
              <div className="col-lg-5 mb-2 p-3">
                <span className="fs-5 fw-medium">New Conversion</span>
                <div className="d-flex flex-column gap-3 mt-4">
                  <div className="d-flex flex-column gap-2">
                    <span className="fs12px " style={{ color: "#7D7D7D" }}>
                      Exchange rate
                    </span>
                    {/* Temporary */}
                    <div className="d-flex gap-2 align-items-center">
                      <span className="fw-medium">1 AUD = 0.690124 USD</span>
                      <img
                        src={downIcon}
                        alt="down"
                        className="cursor-pointer"
                      />
                    </div>
                    <div className="d-flex gap-2 align-items-center">
                      <span className="fs12px " style={{ color: "#7D7D7D" }}>
                        Today at 1:56 PM
                      </span>
                      <img
                        src={refreshIcon}
                        alt="refresh"
                        className="cursor-pointer"
                      />
                    </div>
                  </div>

                  <div className="d-flex flex-column gap-2">
                    <div className="row justify-content-between">
                      <div className="col-9">
                        <label className="fs12px">From (Amount)</label>
                        <Input value={"5000"} className="p-3" />
                      </div>
                      <div className="col-3">
                        <label className="fs12px">Currency</label>
                        <Select defaultValue="AUD" className="p-3" />
                      </div>
                    </div>
                  </div>

                  <div className="d-flex flex-column gap-2">
                    <div className="row justify-content-between">
                      <div className="col-9">
                        <label className="fs12px">To (Amount)</label>
                        <Input value={"5000"} className="p-3" />
                      </div>
                      <div className="col-3">
                        <label className="fs12px">Currency</label>
                        <Select defaultValue="USD" className="p-3" />
                      </div>
                    </div>
                  </div>

                  <div className="d-flex flex-column gap-2">
                    <label className="fs12px">Conversion date</label>
                    <DatePicker className="p-3" />
                    <span className="fs12px" style={{ color: "#7D7D7D" }}>
                      Choose the date you would like Armdw to process this
                      convertion
                    </span>
                  </div>

                  <div className="d-flex flex-column gap-2">
                    <label className="fs12px">Payment method</label>
                    <Select
                      defaultValue="Choose payment method"
                      className="p-3"
                    />
                  </div>

                  <div className="d-flex flex-column gap-2">
                    <label className="fs12px">Account/Card</label>
                    <Input className="p-3" placeholder="Account/Card" />
                  </div>

                  <div className="d-flex flex-column gap-2">
                    <div className="d-flex justify-content-between align-items-center">
                      <label className="fs12px">Valid Until</label>
                      <div className="d-flex gap-2">
                        <span className="fs12px">Future dated</span>
                        <Switch />
                      </div>
                    </div>
                    <DatePicker className="p-3" />
                  </div>

                  <div className="d-flex flex-column gap-2">
                    <label className="fs12px">Target Exchange Rate</label>
                    <Input className="p-3" placeholder="Account/Card" />
                  </div>
                </div>
              </div>

              <div className="col-lg-6 mb-2 p-3">
                <span className="fs-5 fw-medium">Summary</span>
                <div className="d-flex flex-column gap-3 mt-4">
                  <div className="d-flex flex-column gap-2">
                    <span className="fs12px " style={{ color: "#7D7D7D" }}>
                      From amount
                    </span>

                    <div className="d-flex gap-2 align-items-center">
                      <span className="fw-medium">22.00 AUD</span>
                      <img
                        src={australiaFlag}
                        alt="flag"
                        className="cursor-pointer"
                        width={24}
                        height={24}
                      />
                      <span
                        className="fw-medium fs12px"
                        style={{ color: "#7D7D7D" }}
                      >
                        Available balance
                      </span>
                      <span className="fs12px fw-semibold">22.65 AUD</span>
                    </div>
                  </div>

                  <div className="d-flex flex-column gap-2">
                    <span className="fs12px " style={{ color: "#7D7D7D" }}>
                      Exchange rate
                    </span>
                    {/* Temporary */}
                    <div className="d-flex gap-2 align-items-center">
                      <span className="fw-medium">1 AUD = 0.690124 USD</span>
                      <img
                        src={downIcon}
                        alt="down"
                        className="cursor-pointer"
                      />
                    </div>
                    <div className="d-flex gap-2 align-items-center">
                      <span className="fs12px " style={{ color: "#7D7D7D" }}>
                        Today at 1:56 PM
                      </span>
                      <img
                        src={refreshIcon}
                        alt="refresh"
                        className="cursor-pointer"
                      />
                    </div>
                  </div>

                  <div className="d-flex flex-column gap-2">
                    <span className="fs12px " style={{ color: "#7D7D7D" }}>
                      To amount
                    </span>

                    <div className="d-flex gap-2 align-items-center">
                      <span className="fw-medium">15.18 USD</span>
                      <img
                        src={usaFlag}
                        alt="flag"
                        className="cursor-pointer"
                        width={24}
                        height={24}
                      />
                      <span
                        className="fw-medium fs12px"
                        style={{ color: "#7D7D7D" }}
                      >
                        Available balance
                      </span>
                      <span className="fs12px fw-semibold">0.00 USD</span>
                    </div>
                  </div>

                  <div className="d-flex flex-column gap-2">
                    <span className="fs12px" style={{ color: "#7d7d7d" }}>
                      Conversion date
                    </span>
                    <span className="fw-medium">Tuesday, 7 February 2023</span>
                  </div>

                  <div className="mt-4 d-flex flex-column gap-3">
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

                  <div className="mt-4 d-flex flex-column gap-3">
                    <span className="fs-5 fw-bold">Additional Details</span>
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

              <div
                className="d-flex gap-3 rounded-3 p-3 px-4 align-items-center"
                style={{ backgroundColor: "#F7F7F7" }}
              >
                <img src={warningIcon} alt="warning" />
                <span className="fw-medium">
                  Once confirmed, the conversion cannot be cancelled.
                </span>
              </div>

              <div className="d-flex justify-content-md-end justify-content-between mt-4 p-2 gap-3">
                <Button1
                  buttonName={"Save as Draft"}
                  className={"btn-outline-success"}
                />
                <Button1
                  buttonName={"Confirm Conversion"}
                  className="btn-dark "
                />
              </div>
            </div>
          </div>
        </div>
      </MainLayout>
    </>
  );
};

export default NewConversion;
