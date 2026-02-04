import ManageMySpending from "./ManageMySpending";
import {
  Button1,
  Button2,
  ProgressBar,
  Select,
  MultiColorBar,
  Checkbox,
} from "../index";
import settingIcon from "../../assets/icons/settings-icon-green.png";
import { DatePicker, Input, Modal } from "antd";
import { useState } from "react";
import rentIcon from "../../assets/images/rent.png";
import loanIcon from "../../assets/images/loan-icon.png";
import gameIcon from "../../assets/images/game.png";
import cartIcon from "../../assets/images/cart.png";
import cardIcon from "../../assets/images/credit-card-icon.png";
import healthIcon from "../../assets/images/health.png";
import travelIcon from "../../assets/images/travel.png";
import giftIcon from "../../assets/images/gift.png";
import Table from "../table/Table";
import plusIcon from "../../assets/icons/plus-icon.png";
import downIcon from "../../assets/icons/chevron-down.png";
import circleIcon from "../../assets/icons/Ellipse 81.png";
import deleteIcon from "../../assets/icons/trashcan-icon.png";

const SpendingReport = () => {
  const [openModal, setOpenModal] = useState(false);
  const [addTag, setAddTag] = useState([1]);
  const spendingReportData = [
    {
      categoryData: {
        icon: rentIcon,
        color: "#E8550D",
        name: "Rent",
      },
      percentage: 12.5,
      amount: "-1,663 AUD",
    },
    {
      categoryData: {
        icon: loanIcon,
        color: "#F7A64F",
        name: "Mortgage & Loans",
      },
      percentage: 12.5,
      amount: "-1,663 AUD",
    },
    {
      categoryData: {
        icon: cartIcon,
        color: "#F2E103",
        name: "Groceries",
      },
      percentage: 12.5,
      amount: "-1,663 AUD",
    },
    {
      categoryData: {
        icon: cardIcon,
        color: "#1BBB6B",
        name: "Others & ATM",
      },
      percentage: 12.5,
      amount: "-1,663 AUD",
    },
    {
      categoryData: {
        icon: healthIcon,
        color: "#3CADF1",
        name: "Health",
      },
      percentage: 12.5,
      amount: "-1,663 AUD",
    },
    {
      categoryData: {
        icon: giftIcon,
        color: "#2660CE",
        name: "Gift & Donation",
      },
      percentage: 12.5,
      amount: "-1,663 AUD",
    },
    {
      categoryData: {
        icon: travelIcon,
        color: "#922590",
        name: "Travel",
      },
      percentage: 12.5,
      amount: "-1,663 AUD",
    },
    {
      categoryData: {
        icon: gameIcon,
        color: "#C9C9C9",
        name: "Hobbies & Entertainment",
      },
      percentage: 12.5,
      amount: "-1,663 AUD",
    },
    {
      categoryData: {
        name: "Total",
      },
      amount: "-1,663 AUD",
    },
  ];

  const bankAccountsDetails = [
    {
      icon: circleIcon,
      name: "Personal Account",
    },
    {
      icon: circleIcon,
      name: "Saving Account",
    },
    {
      icon: circleIcon,
      name: "Standard Checking",
    },
    {
      icon: circleIcon,
      name: "Transactional Account",
    },
  ];

  const creditCardDetails = [
    {
      icon: circleIcon,
      name: "American Express Platinum Edge",
    },
  ];

  const loansDetails = [
    {
      icon: circleIcon,
      name: "Personal loans",
    },
  ];
  const investmentDetails = [
    {
      icon: circleIcon,
      name: "AMP Flexible Super - Super Account",
    },
    {
      icon: circleIcon,
      name: "ANZ Account",
    },
  ];

  const spendingReportHeaders = ["Categories", "Percentage(%)", "Amount"];

  return (
    <>
      {/* Modal For Manage Tags */}
      <Modal
        title={<p className="text-center fs-5 fw-semibold">Manage Your Tags</p>}
        centered
        width={350}
        open={openModal}
        onCancel={() => setOpenModal(false)}
        onOk={() => setOpenModal(false)}
        okText={"Save"}
        okButtonProps={{ className: "bg-black text-white rounded-pill" }}
        cancelButtonProps={{
          className: "rounded-pill",
          style: { borderColor: "#E7040C ", color: "#E7040C" },
        }}
      >
        <div className="d-flex flex-column  gap-3">
          <span className="fs12px" style={{ color: "#7D7D7D" }}>
            Use <span className="text-black">tags</span> to group and find
            transactions across multiple categories. For example :
          </span>

          <ul className="ps-4 fs12px" style={{ color: "#7D7D7D" }}>
            <li>
              <span className="text-black">Reimburse</span> to track all your
              business expenses
            </li>

            <li>
              <span className="text-black">Spouse </span> to separate your
              spouse's transactions
            </li>
            <li>
              <span className="text-black">Graceland</span> for your summer
              vacation road trip
            </li>
          </ul>

          {addTag.map(({ m }, key) => (
            <div
              key={key}
              className="d-flex justify-content-between align-items-center p-1"
            >
              <Input
                className="p-3 w-75 fw-semibold"
                placeholder="Enter Tag "
                value={`Tags ${key + 1}`}
              />
              <div className="pe-3 ">
                <img src={deleteIcon} alt="trash" className=" cursor-pointer" />
              </div>
            </div>
          ))}

          <div
            className="p-3 rounded-3  d-flex gap-2 align-items-center justify-content-center cursor-pointer"
            style={{ backgroundColor: "#F9F9F9" }}
            onClick={() => setAddTag([...addTag, addTag])}
          >
            <img src={plusIcon} alt="add" />
            <span className="fs-6 fw-semibold" style={{ color: "#1bbb6b" }}>
              Add Tags
            </span>
          </div>
        </div>
      </Modal>

      <ManageMySpending navName={"Manage My Speding"}>
        <div className="row mt-3">
          <div className="d-flex justify-content-sm-between justify-content-center flex-wrap flex-sm-wrap align-items-center">
            <span className="fs-5 fw-semibold">Spending Report</span>
            <div className="d-flex gap-2 align-items-center">
              <Button2
                buttonName={"Manage Tags"}
                className={"btn-outline-success"}
                divClassName={"gap-1"}
                onClick={() => setOpenModal(true)}
                icon={<img src={settingIcon} alt="setting" />}
              />
              <Select
                defaultValue="Quick Actions"
                className="bg-black text-white rounded-5 change-down-icon-white"
                popupClassName="bg-white text-black"
                selectStyle={{ width: "150px" }}
              />
            </div>
          </div>

          <div className="col-lg-8 mt-3 ">
            <div className="d-flex flex-column rounded-3 border">
              <div className="d-flex justify-content-between align-items-center p-3 px-4 border-bottom">
                <span className="fs-5 fw-medium">Bank Accounts</span>
                <div className="d-flex align-items-center gap-2 justify-content-end">
                  <DatePicker
                    className="rounded-pill"
                    placeholder="Custom date"
                  />
                  <Select className="rounded-pill w-25" defaultValue="Type" />
                  <span
                    className="fs14px fw-semibold cursor-pointer "
                    style={{ color: "#1bbb6b" }}
                  >
                    View all categories
                  </span>
                </div>
              </div>

              <div className="d-flex flex-column gap-3 p-3 px-4">
                <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 gap-md-0">
                  <div className="d-flex flex-column  ">
                    <span className="fs12px " style={{ color: "#7D7D7D" }}>
                      Total Income of last 30 days
                    </span>
                    <span
                      className="fs-5 fw-medium"
                      style={{ color: "#1bbb6b" }}
                    >
                      54,938 AUD
                    </span>
                  </div>
                  <div style={{ width: "65%" }}>
                    <ProgressBar
                      percent={100}
                      strokeColor="#1bbb6b"
                      strokeWidth={"15px"}
                    />
                  </div>
                </div>

                <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 gap-md-0">
                  <div className="d-flex flex-column  ">
                    <span className="fs12px " style={{ color: "#7D7D7D" }}>
                      Total Spending of last 30 days
                    </span>
                    <span
                      className="fs-5 fw-medium"
                      style={{ color: "#FC555B" }}
                    >
                      -15,442 AUD
                    </span>
                  </div>
                  <div style={{ width: "65%" }}>
                    <MultiColorBar border={true} />
                  </div>
                </div>

                <Table
                  SpendingReportTable={true}
                  tableBody={spendingReportData}
                  tableHeaders={spendingReportHeaders}
                  condition1={"col-6"}
                  condition2={""}
                  keyNumber1={0}
                  className={"w-100"}
                />
              </div>
            </div>
          </div>

          <div className="col-lg-4 mt-3">
            <div className="d-flex flex-column justify-content-between rounded-3 border  h-100">
              <div className="d-flex flex-column ">
                <div className="d-flex justify-content-between align-items-center p-3">
                  <span className="fs-5 fw-semibold">Filter</span>
                  <span
                    className="fw-medium fs14px cursor-pointer"
                    style={{ color: "#1bbb6b" }}
                  >
                    Reset
                  </span>
                </div>
                {/* Date */}
                <div className="d-flex justify-content-between align-items-center border-bottom p-3">
                  <span className="fw-medium">Date</span>
                  <div className="d-flex gap-2 align-items-center">
                    <span className="fs14px" style={{ color: "#7D7D7D" }}>
                      Last 90 Days
                    </span>
                    <img
                      src={downIcon}
                      alt="down"
                      className="cursor-pointer"
                      width={18}
                      height={18}
                    />
                  </div>
                </div>

                {/* Category */}
                <div className="d-flex justify-content-between align-items-center border-bottom p-3">
                  <span className="fw-medium">Categories</span>
                  <div className="d-flex gap-2 align-items-center">
                    <span className="fs14px" style={{ color: "#7D7D7D" }}>
                      0 Selected
                    </span>
                    <img
                      src={plusIcon}
                      alt="add"
                      className="cursor-pointer"
                      width={18}
                      height={18}
                    />
                  </div>
                </div>

                {/* Tags */}
                <div className="d-flex justify-content-between align-items-center border-bottom p-3">
                  <span className="fw-medium">Tags</span>
                  <div className="d-flex gap-2 align-items-center">
                    <span className="fs14px" style={{ color: "#7D7D7D" }}>
                      0 Selected
                    </span>
                    <img
                      src={plusIcon}
                      alt="add"
                      className="cursor-pointer"
                      width={18}
                      height={18}
                    />
                  </div>
                </div>

                {/* Accounts */}
                <div className="d-flex flex-column gap-2 p-3 ">
                  <div className="d-flex justify-content-between align-items-center ">
                    <span className="fw-medium">Accounts</span>
                    <div className="d-flex gap-2 align-items-center">
                      <span className="fs14px" style={{ color: "#7D7D7D" }}>
                        7 Selected
                      </span>
                      <img
                        src={plusIcon}
                        alt="add"
                        className="cursor-pointer"
                        width={18}
                        height={18}
                      />
                    </div>
                  </div>

                  <div className="d-flex flex-column gap-2">
                    <span className="fs14px" style={{ color: "#7d7d7d" }}>
                      Bank Accounts
                    </span>
                    {bankAccountsDetails.map(({ name, icon }, key) => (
                      <div
                        key={key}
                        className="d-flex gap-2 align-items-center"
                      >
                        <Checkbox />
                        <img src={icon} width={20} height={20} alt="icon" />
                        <span className="fs12px fw-medium">{name}</span>
                      </div>
                    ))}
                  </div>

                  <div className="d-flex flex-column gap-2">
                    <span className="fs14px" style={{ color: "#7d7d7d" }}>
                      Credit Card
                    </span>
                    {creditCardDetails.map(({ name, icon }, key) => (
                      <div
                        key={key}
                        className="d-flex gap-2 align-items-center"
                      >
                        <Checkbox />
                        <img src={icon} width={20} height={20} alt="icon" />
                        <span className="fs12px fw-medium">{name}</span>
                      </div>
                    ))}
                  </div>

                  <div className="d-flex flex-column gap-2">
                    <span className="fs14px" style={{ color: "#7d7d7d" }}>
                      Loans
                    </span>
                    {loansDetails.map(({ name, icon }, key) => (
                      <div
                        key={key}
                        className="d-flex gap-2 align-items-center"
                      >
                        <Checkbox />
                        <img src={icon} width={20} height={20} alt="icon" />
                        <span className="fs12px fw-medium">{name}</span>
                      </div>
                    ))}
                  </div>

                  <div className="d-flex flex-column gap-2">
                    <span className="fs14px" style={{ color: "#7d7d7d" }}>
                      Investment
                    </span>
                    {investmentDetails.map(({ name, icon }, key) => (
                      <div
                        key={key}
                        className="d-flex gap-2 align-items-center"
                      >
                        <Checkbox />
                        <img src={icon} width={20} height={20} alt="icon" />
                        <span className="fs12px fw-medium">{name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <Button1
                buttonName={"View Transaction"}
                className={"btn-outline-success m-3"}
              />
            </div>
          </div>
        </div>
      </ManageMySpending>
    </>
  );
};

export default SpendingReport;
