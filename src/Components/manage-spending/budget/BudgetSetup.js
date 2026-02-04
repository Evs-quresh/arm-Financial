import ManageMySpending from "../ManageMySpending";
import {
  Button1,
  Button2,
  Select,
  ProgressBar,
  MultiColorBar,
  SmallCircle,
} from "../../index";
import { Input } from "antd";
import searchIcon from "../../../assets/icons/search-icon.png";
import sortIcon from "../../../assets/icons/sort-icon.png";
import plusIcon from "../../../assets/icons/plus.png";
import downIcon from "../../../assets/icons/chevron-down.png";
import { CreditCardIcon, NoteIcon } from "../../svg-organizer/SvgOrganizer";
import { useState } from "react";
import { VerticalBar } from "../../vertical-bar/VerticalBar";
import { useNavigate } from "react-router-dom";

const BudgetSetup = () => {
  const [showDropDown, setShowDropDown] = useState({ 0: true, 2: true });
  const navigate = useNavigate();
  const budgetSetupReport = [
    {
      name: "Income",
      budgetTotal: "10,000 AUD",

      dropDownInfo: [
        {
          icon: <NoteIcon color="#1bbb6b" />,
          name: "Income - Pay & Salary",
          amount: "8,000 AUD",
        },
        {
          icon: <CreditCardIcon color="#1bbb6b" />,
          name: "Income - Other",
          amount: "2,000 AUD",
        },
      ],
    },
    {
      name: "Essentials",
      budgetTotal: "10,000 AUD",

      dropDownInfo: [
        {
          icon: <NoteIcon color="#1bbb6b" />,
          name: "Essentails - Pay & Salary",
          amount: "8,000 AUD",
        },
        {
          icon: <CreditCardIcon color="#1bbb6b" />,
          name: "Essentails - Other",
          amount: "2,000 AUD",
        },
      ],
    },
    {
      name: "Rent & Utilities",
      budgetTotal: "30,000 AUD",

      dropDownInfo: [
        {
          icon: <NoteIcon color="#1bbb6b" />,
          name: "Income - Pay & Salary",
          amount: "10,000 AUD",
        },
        {
          icon: <NoteIcon color="#1bbb6b" />,
          name: "Income - Pay & Salary",
          amount: "10,000 AUD",
        },
        {
          icon: <NoteIcon color="#1bbb6b" />,
          name: "Income - Pay & Salary",
          amount: "10,000 AUD",
        },
      ],
    },
    {
      name: "Savings",
      budgetTotal: "10,000 AUD",

      dropDownInfo: [
        {
          icon: <CreditCardIcon color="#1bbb6b" />,
          name: "Savings - Other",
          amount: "10,000 AUD",
        },
      ],
    },
  ];

  const onDropDownClick = (key) => {
    if (showDropDown[key]) {
      setShowDropDown({ ...showDropDown, [key]: false });
    } else {
      setShowDropDown({ ...showDropDown, [key]: true });
    }
  };

  const monthlyReviewReport = [
    {
      name: "Income",
      color: "#1bbb6b",
      amount: "10,500 AUD",
    },
    {
      name: "Essentials",
      color: "#F7A64F",
      amount: "6,449 AUD",
    },
    {
      name: "Lifestyles",
      color: "#FC555B",
      amount: "1,041 AUD",
    },
    {
      name: "Saving",
      color: "#E3E3E3",
      amount: "0 AUD",
    },
  ];
  return (
    <>
      <ManageMySpending navName={"Manage My Spending"}>
        <div className="row mt-3">
          <div className="d-flex justify-content-lg-between justify-content-center align-items-center flex-wrap  flex-lg-nowrap">
            <span className="fs-5 fw-semibold">Budget Setup</span>
            <div className="d-flex gap-2 align-items-center flex-wrap flex-lg-nowrap justify-content-center ">
              <Input
                className="rounded-pill w-auto"
                prefix={
                  <img src={searchIcon} alt="search" width={14} height={14} />
                }
                placeholder="Search"
              />
              <Button2
                buttonName={"Sort"}
                divClassName={"gap-2"}
                className={"border"}
                icon={<img src={sortIcon} alt="sort" />}
              />
              <Button2
                buttonName={"Sort"}
                divClassName={"gap-2"}
                className={"border"}
                icon={<img src={sortIcon} alt="sort" />}
              />
              <Button2
                buttonName={"Create a Budget"}
                divClassName={"gap-2"}
                className={"btn-outline-success px-3 "}
                icon={<img src={plusIcon} alt="add" />}
                onClick={() => navigate("/create-budget")}
              />
              <Select
                defaultValue="Quick Actions"
                className="bg-black text-white rounded-5 change-down-icon-white"
                popupClassName="bg-white text-black"
                selectStyle={{ width: "150px" }}
              />
            </div>
          </div>

          <div className="col-lg-8 mt-3">
            <div className="d-flex flex-column gap-3">
              {budgetSetupReport.map(
                ({ name, budgetTotal, dropDownInfo }, key) => (
                  <div
                    key={key}
                    className="d-flex flex-column gap-3 border rounded-3"
                  >
                    <div className="d-flex justify-content-between align-items-center p-3 px-5 ">
                      <div className="d-flex gap-3 align-items-center">
                        <img
                          src={downIcon}
                          alt="down"
                          style={{
                            transform: showDropDown[key]
                              ? "rotate(0deg)"
                              : "rotate(-90deg)",
                          }}
                          className="cursor-pointer align-self-end"
                          onClick={() => onDropDownClick(key)}
                        />
                        <span className="fs-5 fw-semibold">{name}</span>
                      </div>

                      <div className="d-flex gap-2 align-items-center">
                        <span
                          className="fs14px fw-medium"
                          style={{ color: "#7D7D7D" }}
                        >
                          Budget Total
                        </span>
                        <span
                          className="fw-semibold"
                          style={{ color: "#1bbb6b" }}
                        >
                          {budgetTotal}
                        </span>
                      </div>
                    </div>

                    {showDropDown[key] && (
                      <div className="d-flex flex-column p-4 px-5 border-top gap-3">
                        {dropDownInfo.map(({ name, amount, icon }, key2) => (
                          <div
                            key={key2}
                            className={`d-flex justify-content-between align-items-center  ${
                              !(key2 === dropDownInfo.length - 1) &&
                              "border-bottom pb-3"
                            }`}
                          >
                            <div className="d-flex gap-2 align-items-center">
                              {icon}
                              <span className="fs13px fw-semibold">{name}</span>
                            </div>

                            <span className="fs14px fw-semibold">{amount}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )
              )}
            </div>
          </div>

          <div className="col-lg-4 mt-3">
            <div className="d-flex flex-column gap-2  border rounded-3">
              <div className="d-flex flex-column gap-3  p-3">
                <span className="fs-5 fw-semibold">Monthly Review</span>

                <ProgressBar
                  label={"Income"}
                  labelClassName="fw-semibold"
                  percent={100}
                  strokeColor="#1bbb6b"
                  strokeWidth={"14px"}
                />

                <MultiColorBar
                  height="14px"
                  label={"Saving"}
                  labelClassName={"fw-semibold"}
                  colors={["#F7A64F", "#FC555B", "#E3E3E3"]}
                />
                <div className="d-flex flex-column gap-3 border-bottom pb-3">
                  {monthlyReviewReport.map(({ name, color, amount }) => (
                    <div className="d-flex justify-content-between align-items-center">
                      <div className="d-flex gap-2 align-items-center">
                        <SmallCircle color={color} />
                        <span className="fs12px fw-semibold">{name}</span>
                      </div>
                      <span
                        className="fs12px fw-bold"
                        style={{
                          color: `${name === "Income" ? "#1bbb6b" : "#FC555B"}`,
                        }}
                      >
                        {amount}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="d-flex justify-content-between align-items-center p-3 pt-0 border-bottom">
                <span className="fs14px fw-medium" style={{ color: "#7D7D7D" }}>
                  Surplus
                </span>
                <span className="fs14px fw-semibold">3,009 AUD</span>
              </div>

              <div className="d-flex flex-column gap-3  border-bottom p-3">
                <span className="fs-5 fw-semibold">Yearly Overview</span>
                <div className="d-flex flex-column gap-2 border-bottom pb-3">
                  <span className="fs-6 fw-semibold">
                    July 2022 - June 2021
                  </span>
                  <div className="d-flex justify-content-between align-items-center">
                    <span className="fs14px fw-medium">Income</span>
                    <span
                      className="fs14px fw-semibold"
                      style={{ color: "#1bbb6b" }}
                    >
                      130,500 AUD
                    </span>
                  </div>
                  <div className="d-flex justify-content-between align-items-center">
                    <span className="fs14px fw-medium">Expenses</span>
                    <span
                      className="fs14px fw-semibold"
                      style={{ color: "#FC555B" }}
                    >
                      77,123 AUD
                    </span>
                  </div>
                </div>
                <div className="d-flex justify-content-between align-items-center ">
                  <span
                    className="fs14px fw-medium"
                    style={{ color: "#7D7D7D" }}
                  >
                    Surplus
                  </span>
                  <span className="fs14px fw-semibold">3,009 AUD</span>
                </div>
              </div>

              <div className="d-flex flex-column gap-3 p-3">
                <div className="d-flex flex-column gap-1">
                  <span className="fs-5 fw-semibold">
                    Income - Pay & Salary
                  </span>
                  <span
                    className="fs12px fw-medium pe-5"
                    style={{ color: "#B0B0B0" }}
                  >
                    You have had an average salary of 6,385 AUD over the last 3
                    months.
                  </span>
                </div>

                <div
                  className="p-3 rounded-3 d-flex justify-content-center align-items-center"
                  style={{ backgroundColor: "#F9F9F9" }}
                >
                  <VerticalBar
                    displayLegends={false}
                    displayNumberOnYAxis={false}
                    label={["Feb", "Mar", "Apr", "May", "Jun"]}
                    barChartData={[
                      {
                        label: "Income",
                        data: ["Feb", "Mar", "Apr", "May", "Jun"].map(() =>
                          Math.floor(Math.random() * 1000000)
                        ),
                        backgroundColor: "#1bbb6b",
                        borderRadius: 50,
                        borderSkipped: false,
                        barThickness: 20,
                      },
                    ]}
                  />
                </div>

                <Button1
                  buttonName={"View Transaction"}
                  className={"btn-outline-success m-3"}
                />
              </div>
            </div>
          </div>
        </div>
      </ManageMySpending>
    </>
  );
};

export default BudgetSetup;
