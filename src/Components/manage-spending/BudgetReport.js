import {
  Button1,
  Button2,
  ProgressBar,
  Select,
  SmallCircle,
  SuccessTag,
} from "../index";

import infoIcon from "../../assets/icons/inforound-icon.png";
import winterIcon from "../../assets/icons/winter-Icon.png";
import tagIcon from "../../assets/icons/tag-icon.png";
import { CiCalendar } from "react-icons/ci";
import plusIcon from "../../assets/icons/plus-circle-white.png";
import { DatePicker, Input, Modal } from "antd";
import ManageMySpending from "./ManageMySpending";
import PieChart from "../piechart/Piechart";
import billIcon from "../../assets/icons/bill-Icon.png";
import rentIcon from "../../assets/images/building.png";
import cartIcon from "../../assets/images/shopping-cart.png";
import noteIcon from "../../assets/images/bank-note.png";
import creditcardIcon from "../../assets/images/creditcard-normal.png";
import barChartDemo from "../../assets/bar-chart-demo.png";
import barChartLegend from "../../assets/bar-chart-legend-demo.png";
import { useState } from "react";
import Meter from "../meter/Meter";

const BudgetReport = () => {
  const [openModal, setOpenModal] = useState(false);
  const budgetReportDetails = [
    {
      icon: billIcon,
      name: "Bills being Watched",
      info: "0",
    },
    {
      icon: billIcon,
      name: "Bills to setup",
      info: "2",
    },
    {
      icon: billIcon,
      name: "Critical bills to pay",
      info: "0",
    },
  ];

  const incomeDetails = [
    {
      name: "Received",
      amount: "$2,200",
    },
    {
      name: "Budget",
      amount: "$2,500",
    },
    {
      name: "Remaining",
      amount: "$300",
    },
  ];

  const expenseDetails = [
    {
      name: "Spent",
      amount: "$2,000",
    },
    {
      name: "Budget",
      amount: "$2,200",
    },
    {
      name: "Remaining",
      amount: "$200",
    },
  ];

  const emergencyFundDetails = [
    {
      name: "Saved",
      amount: "$2.164",
    },
    {
      name: "Target",
      amount: "$2.164",
    },
    {
      name: "Remaining",
      amount: "$2.164",
    },
  ];

  const totalSpendingPieChartData = [
    {
      name: "Rent",
      color: "#E8550D",
      icon: rentIcon,
      amount: "-4,626 AUD",
      percent: 25,
    },
    {
      name: "Mortagage & Loans",
      color: "#F2E103",
      icon: noteIcon,
      amount: "-1,685 AUD",
      percent: 12.5,
    },
    {
      name: "Groceries",
      color: "#1BBB6B",
      icon: cartIcon,
      amount: "-1,663 AUD",
      percent: 12.5,
    },
    {
      name: "Others & ATM",
      color: "#2660CE",
      icon: creditcardIcon,
      amount: "-1,376 AUD",
      percent: 12.5,
    },
    {
      name: "empty",
      color: "#E3E3E3",
      percent: 37.5,
    },
  ];

  const myBillPieChartData = [
    {
      name: "Due Soon",
      percent: 37.5,
      amount: "-4,626 AUD",
      color: "#F7A64F",
    },
    {
      name: "Paid",
      percent: 50,
      amount: "-1,663 AUD",
      color: "#1BBB6B",
    },
    {
      name: "Overdue",
      percent: 12.5,
      amount: "-1,663 AUD",
      color: "#FC555B",
    },
  ];
  return (
    <>
      {/* Modal For Setup Now */}
      <Modal
        title={<p className="text-center fs-5 fw-semibold">Setup</p>}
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
            By providing these details you'll be able to see how your spending
            and income comapre to people like you.
          </span>

          <div className="d-flex flex-column gap-2">
            <label className="fs12px">Income</label>
            <Input className="p-3 " placeholder="Your Income" />
          </div>
          <div className="d-flex flex-column gap-2">
            <label className="fs12px">Date of Birth</label>
            <DatePicker className="p-3" placeholder="DD-MM-YY" />
          </div>
          <div className="d-flex flex-column gap-2">
            <label className="fs12px">Location</label>
            <Input className="p-3 " placeholder="Your Loation" />
          </div>
          <div className="d-flex flex-column gap-2">
            <label className="fs12px">Ocupation</label>
            <Input className="p-3 " placeholder="Your occupation" />
          </div>
        </div>
      </Modal>

      <ManageMySpending
        navName={"Income & Expenses Dashboard"}
        showQuickAction={true}
      >
        <div className="d-flex flex-column gap-3 mt-5">
          <div className="d-flex align-items-center justify-content-md-between flex-wrap gap-3 gap-md-0 justify-content-center">
            <span className="fs-5 fw-medium">Budget Report</span>
            <Button2
              buttonName={"Add an item to the dashboard"}
              icon={<img src={plusIcon} alt="add" />}
              className={"btn-dark"}
              divClassName={"gap-2"}
            />
          </div>

          <div className="d-flex justify-content-between gap-3 align-items-center w-100 overflow-md-visible overflow-auto">
            {budgetReportDetails.map(({ icon, name, info }, key) => (
              <div
                key={key}
                className="d-flex align-items-center gap-3 p-3 border rounded-3"
                style={{
                  borderColor: "#E3E3E3",
                  minWidth: "22.5rem",
                  height: "6.5rem",
                }}
              >
                <img src={icon} alt="bill" />
                <div className="d-flex flex-column gap-2">
                  <span
                    className="fs14px fw-medium"
                    style={{ color: "#7D7D7D" }}
                  >
                    {name}
                  </span>
                  <span className="fs-5 fw-medium">{info}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="d-flex flex-column gap-5 mt-5">
          <div className="row gap-lg-0 gap-5">
            <div className="col-lg-6">
              <div className="d-flex flex-column gap-5">
                {/* My Budget  */}
                <div className="d-flex flex-column gap-2">
                  <div className="d-flex justify-content-between align-items-center">
                    <span className="fw-medium fs-5">My Budget</span>
                    <DatePicker
                      placeholder="JUN-23 to JUL-23"
                      className="rounded-pill"
                    />
                  </div>

                  <div className="d-flex flex-column gap-4 border rounded-3 p-3">
                    {/* Income */}
                    <div className="d-flex flex-column gap-2">
                      <div className="d-flex justify-content-between align-items-center">
                        <label className="fs-6 fw-semibold">Income</label>
                        <span
                          className="fs-6 fw-semibold cursor-pointer"
                          style={{ color: "#1bbb6b" }}
                        >
                          View Details
                        </span>
                      </div>
                      <ProgressBar percent={70} />
                      <div
                        className="d-flex justify-content-between align-items-center"
                        style={{ width: "90%" }}
                      >
                        {incomeDetails.map(({ name, amount }, key) => (
                          <span key={key} className="fs12px ">
                            {name}: {"  "}
                            <span
                              className="fw-semibold"
                              style={{ color: "#1bbb6b" }}
                            >
                              {amount}
                            </span>
                          </span>
                        ))}
                      </div>
                    </div>
                    {/* Expense */}
                    <div className="d-flex flex-column gap-2">
                      <ProgressBar
                        label={"Expense"}
                        percent={80}
                        labelClassName="fs-6 fw-medium"
                        strokeColor="#FC555B"
                        width="80%"
                      />

                      <div
                        className="d-flex justify-content-between align-items-center "
                        style={{ width: "90%" }}
                      >
                        {expenseDetails.map(({ name, amount }, key) => (
                          <span key={key} className="fs12px ">
                            {name}: {"  "}
                            <span
                              className="fw-semibold"
                              style={{ color: "#FC555B" }}
                            >
                              {amount}
                            </span>
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Total Spending */}
                <div className="d-flex flex-column gap-2">
                  <div className="d-flex justify-content-between align-items-center">
                    <span className="fw-medium fs-5">Total Spending</span>
                    <div className="d-flex gap-2">
                      <Select
                        className="rounded-pill w-50"
                        defaultValue="Currency "
                      />
                      <DatePicker
                        placeholder="JUN-23 to JUL-23"
                        className="rounded-pill"
                      />
                    </div>
                  </div>

                  <div className="d-flex justify-content-md-between flex-wrap  flex-md-nowrap justify-content-center  gap-4 align-items-center border rounded-3 p-3">
                    <div style={{ width: "35%" }}>
                      <PieChart
                        textOffset={-34}
                        pieData={totalSpendingPieChartData}
                      />
                    </div>

                    <div className="d-flex flex-column gap-2 w-75">
                      <div className="d-flex justify-content-between align-items-center">
                        <span className="fs12px">Top categories</span>
                        <span
                          className="fs14px fw-semibold cursor-pointer"
                          style={{ color: "#1bbb6b" }}
                        >
                          View Details
                        </span>
                      </div>

                      {totalSpendingPieChartData.map(
                        ({ name, icon, percent, color, amount }, key) => {
                          return (
                            !(name === "empty") && (
                              <div
                                key={key}
                                className="d-flex justify-content-between  align-items-center"
                              >
                                <div className="d-flex gap-2  align-items-center">
                                  <SmallCircle color={color} />

                                  <img src={icon} alt="" />
                                  <span className="fw-medium fs14px">
                                    {name}
                                  </span>
                                </div>
                                <div className="d-flex gap-2 align-items-center">
                                  <span
                                    className="fs12px fw-medium"
                                    style={{ color: "#FC555B" }}
                                  >
                                    {amount}
                                  </span>
                                  <span
                                    className="fs12px"
                                    style={{ color: "#7D7D7D" }}
                                  >
                                    {percent}%
                                  </span>
                                </div>
                              </div>
                            )
                          );
                        }
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              {/* Cash Flow */}
              <div className="d-flex flex-column gap-2">
                <div className="d-flex justify-content-between align-items-center">
                  <span className="fw-medium fs-5">Cashflow</span>

                  <DatePicker
                    placeholder="Custom date"
                    className="rounded-pill"
                  />
                </div>
                <div className="d-flex flex-column gap-4 border rounded-3 p-3"></div>
              </div>
            </div>
          </div>

          <div className="row gap-lg-0 gap-5">
            <div className="col-lg-6">
              {/*My Bills  */}
              <div className="d-flex flex-column gap-2">
                <div className="d-flex justify-content-between align-items-center">
                  <span className="fw-medium fs-5">My Bills</span>

                  <DatePicker
                    placeholder="JUN-23 to JUL-23"
                    className="rounded-pill"
                  />
                </div>

                <div className="d-flex justify-content-between  gap-5 align-items-center border rounded-3 p-3">
                  <div style={{ width: "35%" }}>
                    <PieChart textOffset={-30} pieData={myBillPieChartData} />
                  </div>

                  <div className="d-flex flex-column gap-2 w-75">
                    <span
                      className="fs14px fw-semibold cursor-pointer text-end"
                      style={{ color: "#1bbb6b" }}
                    >
                      View Details
                    </span>

                    {myBillPieChartData.map(
                      ({ name, percent, color, amount }, key) => (
                        <div
                          key={key}
                          className="d-flex justify-content-between align-items-center"
                        >
                          <div className="d-flex gap-2  align-items-center">
                            <SmallCircle color={color} />

                            <div className="d-flex flex-column gap-1">
                              <span className="fw-medium fs14px">{name}</span>
                              <span
                                className="fs12px"
                                style={{ color: "#7D7D7D" }}
                              >
                                {percent}%
                              </span>
                            </div>
                          </div>

                          <span
                            className="fs12px fw-medium"
                            style={{ color: "#FC555B" }}
                          >
                            {amount}
                          </span>
                        </div>
                      )
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              {/* Tax Deductions */}
              <div className="d-flex flex-column gap-4 border rounded-3 p-3 px-4">
                <div className="d-flex justify-content-between align-items-center flex-md-nowrap flex-wrap gap-3">
                  <span className="fs-5 fw-semibold">Tax deductions</span>
                  <div className="d-flex gap-2 align-items-center">
                    <Button2
                      buttonName={"Income Tax"}
                      className={"border"}
                      icon={<img src={tagIcon} alt="tag" />}
                      divClassName={"gap-2"}
                    />
                    <span className="fw-semibold" style={{ color: "#1bbb6b" }}>
                      View details
                    </span>
                  </div>
                </div>

                <div className="d-flex justify-content-between align-items-center flex-md-nowrap flex-wrap gap-3">
                  <div className="d-flex flex-column gap-1">
                    <span className="fs12px" style={{ color: "#7D7D7D" }}>
                      Total Deductions for 2022-2023
                    </span>
                    <span className="fs-5 fw-semibold">0 AUD</span>
                  </div>

                  <SuccessTag
                    tagName={"You dont have any transaction to review"}
                    className={"rounded-2"}
                  />
                </div>

                <hr className="opacity-25" style={{ color: "#7D7D7D" }} />

                <div className="d-flex justify-content-between align-items-center flex-md-nowrap flex-wrap gap-3">
                  <div className="d-flex flex-column gap-2">
                    <Select
                      className="rounded-pill"
                      options={[
                        {
                          name: "2018-2019",
                          value: "2018-2019",
                        },
                        {
                          name: "2019-2020",
                          value: "2019-2020",
                        },
                        {
                          name: "2020-2021",
                          value: "2020-2021",
                        },
                        {
                          name: "2021-2022",
                          value: "2021-2022",
                        },
                      ]}
                    />
                    <span className="fs12px" style={{ color: "#7D7D7D" }}>
                      AUD in transaction to review
                    </span>
                  </div>

                  <div className="d-flex gap-3 align-items-center">
                    <span className="fw-semibold" style={{ color: "#1bbb6b" }}>
                      20 AUD Tax deduction
                    </span>
                    <span
                      className="fw-semibold cursor-pointer"
                      style={{ color: "#1bbb6b" }}
                    >
                      View year
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="row gap-lg-0 gap-5">
            <div className="col-lg-6">
              {/* People Like Me */}
              <div className="d-flex flex-column gap-4 border rounded-3 p-3 px-4">
                <div className="d-flex justify-content-between align-items-center">
                  <span className="fs-5 fw-semibold ">People Like Me</span>
                  <span
                    className=" fw-semibold cursor-pointer"
                    style={{ color: "#1bbb6b" }}
                  >
                    View details
                  </span>
                </div>

                <div className="d-flex flex-column gap-3 align-items-center position-relative">
                  <img
                    src={barChartDemo}
                    alt="barchart"
                    className="img-fluid"
                  />
                  <img
                    src={barChartLegend}
                    alt="barchart"
                    className="img-fluid"
                  />

                  <Button1
                    buttonName={"Setup Now"}
                    onClick={() => setOpenModal(true)}
                    className={
                      "btn-dark position-absolute top-50 start-50 translate-middle px-4"
                    }
                  />
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              {/* Risk Profile */}
              <div className="d-flex flex-column gap-4 border rounded-3 p-3 px-4">
                <div className="d-flex justify-content-between align-items-center">
                  <span className="fs-5 fw-semibold">Risk Profile</span>

                  <span
                    className="fw-semibold cursor-pointer"
                    style={{ color: "#1bbb6b" }}
                  >
                    Retake Assessment
                  </span>
                </div>

                <div className="d-flex justify-content-md-between justify-content-center gap-2 align-items-center flex-md-nowrap flex-wrap gap-2 ">
                  <div className="d-flex flex-column">
                    <Meter />
                    <span
                      className="fs-3 fw-bold align-self-center"
                      style={{ color: "#0E2C24" }}
                    >
                      685
                    </span>
                  </div>

                  <div
                    className="d-flex flex-column gap-1 rounded-2 p-3"
                    style={{ color: "#F8B063", backgroundColor: "#FEF5EB" }}
                  >
                    <span className="fw-semibold">Medium</span>
                    <span className="fs13px fw-medium">
                      This means that you will be less comfortable, but not
                      overly concerned by short terms variations in investment
                      returns, including negative returns when they occur
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="row gap-lg-0 gap-5">
            <div className="col-lg-6">
              {/* Emergency Fund */}
              <div className="d-flex flex-column gap-4 border rounded-3 p-3 px-4">
                <div className="d-flex justify-content-between align-items-center">
                  <div className="d-flex gap-2 align-items-center">
                    <img src={infoIcon} alt="info" />
                    <span className="fs-5 fw-semibold">Emergency Fund</span>
                  </div>
                  <span
                    className="fw-semibold cursor-pointer"
                    style={{ color: "#1bbb6b" }}
                  >
                    View tracking
                  </span>
                </div>

                <div className="d-flex flex-column gap-2">
                  <div className="d-flex justify-content-between align-items-center">
                    <label className="fs-6 fw-semibold">Emergency Fund</label>
                    <div className="d-flex gap-1 align-items-center">
                      <CiCalendar color="#7D7D7D" />
                      <span className="fs13px" style={{ color: "#7D7D7D" }}>
                        August 21,2022
                      </span>
                    </div>
                  </div>
                  <ProgressBar percent={40} />
                  <div
                    className="d-flex justify-content-between align-items-center"
                    style={{ width: "90%" }}
                  >
                    {emergencyFundDetails.map(({ name, amount }, key) => (
                      <span key={key} className="fs12px ">
                        {name}: {"  "}
                        <span
                          className="fw-semibold"
                          style={{ color: "#1bbb6b" }}
                        >
                          {amount}
                        </span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              {/* Winter Vaction */}
              <div className="d-flex flex-column gap-4 border rounded-3 p-3 px-4">
                <div className="d-flex justify-content-between align-items-center">
                  <div className="d-flex gap-2 align-items-center">
                    <img src={winterIcon} alt="info" />
                    <span className="fs-5 fw-semibold">Winter Vaction</span>
                  </div>
                  <span
                    className="fw-semibold cursor-pointer"
                    style={{ color: "#1bbb6b" }}
                  >
                    View tracking
                  </span>
                </div>

                <div className="d-flex flex-column gap-2">
                  <div className="d-flex justify-content-between align-items-center">
                    <label className="fs-6 fw-semibold">Winter Vaction</label>
                    <div className="d-flex gap-1 align-items-center">
                      <CiCalendar color="#7D7D7D" />
                      <span className="fs13px" style={{ color: "#7D7D7D" }}>
                        August 21,2022
                      </span>
                    </div>
                  </div>
                  <ProgressBar percent={40} />
                  <div
                    className="d-flex justify-content-between align-items-center"
                    style={{ width: "90%" }}
                  >
                    {emergencyFundDetails.map(({ name, amount }, key) => (
                      <span key={key} className="fs12px ">
                        {name}: {"  "}
                        <span
                          className="fw-semibold"
                          style={{ color: "#1bbb6b" }}
                        >
                          {amount}
                        </span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </ManageMySpending>
    </>
  );
};

export default BudgetReport;
