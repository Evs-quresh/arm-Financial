import React from "react";
import MainLayout from "../../layout/MainLayout";
import { Button2, Checkbox, Navbar, Select, Tag } from "../index";
import sortIcon from "../../assets/icons/sort-icon.png";
import LineChart from "../line-chart/LineChart";
import Table from "../table/Table";
import circleIcon from "../../assets/icons/Ellipse 81.png";

const RetirementPlan = () => {
  const labels = [
    "20 y.o",
    "30 y.o",
    "40 y.o",
    "50 y.o",
    "60 y.o",
    "70 y.o",
    "80 y.o",
  ];
  const data = [25, 30, 40, 60, 70, 75, 90];

  const assumptionTableHeader = [
    <Checkbox />,
    "Account",
    "Amount",
    "Investment Tenor",
    "Estimated Targeted",
    "Start Date",
    "Retirement Date",
    "Action",
  ];

  const assumptionTableBody = [
    {
      account: {
        icon: circleIcon,
        name: "Samran",
        accNo: "AUD-******45",
      },
      amount: "500 AUD",
      invesmentTenor: "Semimanually",
      estimatedTargeted: "40%",
      startDate: "05/07/2020",
      retirementDate: "05/07/2020",
    },
    {
      account: {
        icon: circleIcon,
        name: "Samran",
        accNo: "AUD-******45",
      },
      amount: "500 AUD",
      invesmentTenor: "Semimanually",
      estimatedTargeted: "40%",
      startDate: "05/07/2020",
      retirementDate: "05/07/2020",
    },
    {
      account: {
        icon: circleIcon,
        name: "Samran",
        accNo: "AUD-******45",
      },
      amount: "500 AUD",
      invesmentTenor: "Semimanually",
      estimatedTargeted: "40%",
      startDate: "05/07/2020",
      retirementDate: "05/07/2020",
    },
  ];
  return (
    <>
      <MainLayout expand={false}>
        <div>
          <Navbar NavName={"Plan For Retirement"} />
          <div className="container mt-5">
            <div className="row gap-3">
              <div className="d-flex justify-content-md-between justify-content-center gap-md-0 gap-3 align-items-center flex-wrap flex-md-nowrap">
                <span className="fs-5 fw-semibold">Retirement Savings</span>
                <Select
                  defaultValue="Samran Habib-AUD_****45"
                  className="bg-light rounded-5 w-auto"
                  popupClassName="bg-White"
                />
                <Select
                  defaultValue="Quick Actions"
                  className="bg-black text-white rounded-5 change-down-icon-white"
                  popupClassName="bg-white text-black"
                  selectStyle={{ width: "150px" }}
                />
              </div>

              <div className="col-12">
                <div className="d-flex flex-column gap-3 border rounded-3">
                  <div className="d-flex justify-content-between p-3 px-4 align-items-center border-bottom flex-wrap flex-md-nowrap gap-md-0 gap-3">
                    <div className="d-flex flex-column gap-1">
                      <span
                        className="fs14px fw-medium"
                        style={{ color: "#7D7D7D" }}
                      >
                        Estimated retirement savings
                      </span>
                      <span
                        className="fs-4 fw-semibold"
                        style={{ color: "#1bbb6b" }}
                      >
                        2,928,350 AUD
                      </span>
                    </div>

                    <Tag
                      tagName={
                        "There have been changes to Plan for Retirement calculations or assumptions. Edit your Plan to update to your Estimated Retirement Savings"
                      }
                      className={
                        "p-2 px-4 rounded-2 fs12px fw-medium tag-box-width-control"
                      }
                      tagStyle={{
                        backgroundColor: "#FEF5EB",
                        color: "#F7A64F",
                      }}
                    />
                  </div>

                  <div className="p-3 px-4">
                    <LineChart
                      labels={labels}
                      className="border rounded-3"
                      data={data}
                      borderColor={"#1bbb6b"}
                      fillColor="rgba(76, 167, 112, 0.4)"
                    />
                  </div>
                </div>
              </div>

              <div className="col-12">
                <div className="d-flex flex-column gap-3 border rounded-3">
                  <div className="d-flex justify-content-between align-items-center p-3 px-4 border-bottom">
                    <span className="fs-5 fw-medium">Assumptions</span>
                    <Button2
                      buttonName={"Sort"}
                      className={"border"}
                      divClassName={"gap-2"}
                      icon={<img src={sortIcon} alt="sort" />}
                    />
                  </div>

                  <div className="p-3 px-4">
                    <Table
                      AssumptionTable={true}
                      tableHeaders={assumptionTableHeader}
                      tableBody={assumptionTableBody}
                    />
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

export default RetirementPlan;
