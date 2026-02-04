import { DatePicker, Input } from "antd";
import MainLayout from "../../layout/MainLayout";
import { Button1, Button2, Navbar, Select, TagInput } from "../index";
import infoIcon from "../../assets/icons/info-icon.png";
import uploadIcon from "../../assets/icons/upload-icon.png";
import calendarIcon from "../../assets/icons/calendar-icon.png";
import plusIcon from "../../assets/icons/plus-circle-white.png";
import sIcon from "../../assets/temp-icons/s-icon.png";
import aIcon from "../../assets/temp-icons/a-icon.png";
import mIcon from "../../assets/temp-icons/m-icon.png";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const AddExpenses = () => {
  const [splitType, setSplitType] = useState("equally");

  const navigate = useNavigate();
  const splitadjustmentDetails = [
    {
      icon: mIcon,
      name: "Maleachi",
      amount: 650,
      percent: "30%",
    },
    {
      icon: aIcon,
      name: "Alexandra",
      amount: 300,
      percent: "15%",
    },
    {
      icon: aIcon,
      name: "Anders",
      amount: 150,
      percent: "10%",
    },
    {
      icon: sIcon,
      name: "Sandra",
      amount: 500,
      percent: "25%",
    },
  ];
  return (
    <>
      <MainLayout expand={false}>
        <div>
          <Navbar NavName={"Split Payment"} />

          <div className="container mt-5">
            <div className="row">
              <div className="d-flex justify-content-between align-items-center flex-wrap flex-md-nowrap gap-2 gap-md-0">
                <span className="fs-5 fw-semibold">Add Expenses</span>
                <div className="d-flex align-items-center gap-2">
                  <Button1
                    buttonName={"Request Payment"}
                    className={"btn-outline-success"}
                  />
                  <Select
                    defaultValue="Quick Actions"
                    className="bg-black text-white rounded-5 change-down-icon-white"
                    popupClassName="bg-white text-black"
                    selectStyle={{ width: "150px" }}
                  />
                </div>
              </div>

              <div className="col-12 px-4 mt-3">
                <div className="row border rounded-3 p-3 ">
                  <span className="fs-5 fw-semibold">Expenses Details</span>
                  <div className="col-lg-6 mt-3">
                    <div className="d-flex flex-column gap-3 pe-3">
                      <div className="d-flex flex-column gap-2">
                        <label className="fs12px">Split with</label>
                        <Select
                          className="p-3"
                          defaultValue="You and My Friends"
                        />
                      </div>

                      <div className="d-flex flex-column gap-2">
                        <label className="fs12px">Pay by</label>
                        <Select className="p-3" defaultValue="Samran (You)" />
                      </div>

                      <div className="d-flex flex-column gap-2">
                        <label className="fs12px">Expenses title</label>
                        <Input
                          defaultValue={"Winter trip to Europe"}
                          placeholder="Enter expense title"
                          className="p-3"
                        />
                      </div>

                      <div className="d-flex flex-column gap-2">
                        <div className="d-flex gap-3 ">
                          <div className=" d-flex flex-column gap-2 w-75">
                            <label className="fs12px">Amount</label>
                            <Input
                              className="p-3 w-100"
                              placeholder="5000"
                              value={"$2000"}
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
                        <label className="fs12px">Split type</label>
                        <Select
                          className="p-3"
                          options={[
                            { name: "Equally", value: "equally" },
                            { name: "Unequally", value: "unequally" },
                          ]}
                          onChange={(e) => setSplitType(e.target.value)}
                        />
                        <div className="d-flex gap-2 align-items-center">
                          <img src={infoIcon} alt="info" />
                          <span className="fs12px" style={{ color: "#7D7D7D" }}>
                            $250,00 per/person
                          </span>
                        </div>
                      </div>

                      {splitType === "unequally" && (
                        <div className="d-flex flex-column gap-2">
                          <label className="fs12px">Split option</label>
                          <Select
                            className="p-3"
                            options={[
                              { name: "Percentage", value: "percentage" },
                              {
                                name: "Number of Share",
                                value: "numberofshare",
                              },
                              {
                                name: "Amount Adjustment",
                                value: "amountadjustment",
                              },
                            ]}
                          />
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="col-lg-6 mt-3">
                    <div className="d-flex gap-3 flex-column ps-3">
                      <div className="d-flex flex-column gap-2">
                        <label className="fs12px">Group Icon</label>
                        <Input
                          placeholder="Upload or drag files here"
                          className="p-3"
                          suffix={<img src={uploadIcon} alt="upload" />}
                        />
                      </div>

                      <div className="d-flex flex-column gap-2">
                        <label className="fs12px">Date</label>
                        <DatePicker
                          placeholder="Februray 28,2022"
                          className="p-3"
                          suffixIcon={<img src={calendarIcon} alt="" />}
                        />
                      </div>

                      <div className="d-flex flex-column gap-2">
                        <div className="d-flex justify-content-between align-items-center">
                          <label className="fs12px">Split with</label>
                          <Button2
                            buttonName={"New Group"}
                            icon={<img src={plusIcon} alt="add" />}
                            className={"btn-dark py-1 px-3"}
                            divClassName={"gap-2"}
                            onClick={() => navigate("/create-group")}
                          />
                        </div>
                        <Select defaultValue="Select group" className="p-3" />
                      </div>

                      <div className="d-flex flex-column gap-2">
                        <label className="fs12px">Category</label>

                        <Select
                          defaultValue="Choose category"
                          className="p-3"
                        />
                      </div>

                      <div className="d-flex flex-column gap-2">
                        <label className="fs12px">Tags</label>
                        <TagInput
                          className="border py-3"
                          inputBgColor="transparent"
                          tagColor="#1bbb6b"
                          tagTextColor="#000"
                          limit={10}
                          placeholder="Add up to 10 Tags"
                        />
                      </div>

                      {splitType === "unequally" && (
                        <div className="d-flex flex-column gap-4 mt-3">
                          <span className="fs-5 fw-semibold">
                            Split by adjustment
                          </span>

                          <div className="d-flex flex-column gap-2">
                            {splitadjustmentDetails.map(
                              ({ icon, name, amount, percent }, key) => (
                                <div
                                  key={key}
                                  className="d-flex justify-content-between align-items-center"
                                >
                                  <div className="d-flex gap-2 align-items-center w-100">
                                    <img
                                      src={icon}
                                      alt=""
                                      width={40}
                                      className="rounded-circle"
                                    />
                                    <div className="d-flex flex-column">
                                      <span className="fs14px  fw-semibold">
                                        {name}
                                      </span>
                                      <span
                                        className="fs12px "
                                        style={{ color: "#7D7D7D" }}
                                      >
                                        Owes{" "}
                                        <span
                                          className="fw-semibold"
                                          style={{ color: "#1bbb6b" }}
                                        >
                                          ${amount}
                                        </span>
                                      </span>
                                    </div>
                                  </div>

                                  <Input
                                    className="p-3 "
                                    value={percent}
                                    style={{ width: "20%" }}
                                  />
                                </div>
                              )
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="d-flex justify-content-end align-items-center gap-3 mt-5">
                    <Button1 buttonName={"Share"} className={"border"} />
                    <Button1
                      buttonName={"Save as Draft"}
                      className={"btn-outline-success"}
                    />
                    <Button1 buttonName={"Create"} className={"btn-dark"} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </MainLayout>
    </>
  );
};

export default AddExpenses;
