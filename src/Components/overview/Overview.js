import MainLayout from "../../layout/MainLayout";
import { Navbar, ProgressBar, Select, Tag } from "../index";

const Overview = () => {
  const safeSpendingBarInfo = [
    {
      name: "Available Money",
      color: "#1bbb6b",
      amount: "12,685 AUD",
      percent: 94,
    },
    {
      name: "Committed Money",
      color: "#FC555B",
      amount: "8,178 AUD",
      percent: 73,
    },
  ];

  const netWorthBarInfo = [
    {
      name: "Available Money",
      color: "#1bbb6b",
      amount: "$750,000",
      percent: 94,
    },
    {
      name: "Committed Money",
      color: "#FC555B",
      amount: "$50,000",
      percent: 73,
    },
  ];

  const overviewDetails = [
    {
      name: "Safe Spending",
      mainAmount: "4,509 AUD",
      info: safeSpendingBarInfo,
    },
    {
      name: "Net Worth",
      mainAmount: "$700,000",
      info: netWorthBarInfo,
    },
  ];

  const uncategorizedTransactionList = [
    {
      name: "Rent With Love - Transfer to Esteban Rome",
      date: "August 21,2022",
      amount: "-1,663 AUD",
    },
    {
      name: "Rent With Love - Transfer to Esteban Rome",
      date: "August 21,2022",
      amount: "-1,663 AUD",
    },
    {
      name: "Rent With Love - Transfer to Esteban Rome",
      date: "August 21,2022",
      amount: "-1,663 AUD",
    },
    {
      name: "Rent With Love - Transfer to Esteban Rome",
      date: "August 21,2022",
      amount: "-1,663 AUD",
    },
    {
      name: "Rent With Love - Transfer to Esteban Rome",
      date: "August 21,2022",
      amount: "-1,663 AUD",
    },
  ];
  return (
    <>
      <MainLayout expand={false}>
        <div>
          <Navbar NavName={"Overview"} />

          <div className="container mt-5">
            <div className="row">
              <div className="d-flex justify-content-between align-items-center">
                <span className="fs-5 fw-semibold">Overview</span>
                <Select
                  defaultValue="Quick Actions"
                  className="bg-black text-white rounded-5 change-down-icon-white"
                  popupClassName="bg-white text-black"
                  selectStyle={{ width: "150px" }}
                />
              </div>

              <div className="col-lg-6">
                {overviewDetails.map(({ name, mainAmount, info }, key) => (
                  <div
                    key={key}
                    className="d-flex flex-column gap-3 border rounded-3 p-3 px-4 mt-3"
                  >
                    <div className="d-flex justify-content-between align-items-center">
                      <span className="fs-6 fw-semibold">{name}</span>
                      <span
                        className="fs14px fw-semibold cursor-pointer"
                        style={{ color: "#1bbb6b" }}
                      >
                        View Details
                      </span>
                    </div>

                    <div className="d-flex flex-column gap-1">
                      <span
                        className="fs12px fw-medium"
                        style={{ color: "#7D7D7D" }}
                      >
                        {name}
                      </span>

                      <span
                        className="fs-4 fw-semibold"
                        style={{ color: "#1bbb6b" }}
                      >
                        {mainAmount}
                      </span>
                    </div>

                    {info.map(({ name, color, amount, percent }, key) => (
                      <div className="d-flex flex-column gap-1">
                        <div
                          key={key}
                          className="d-flex justify-content-between align-items-center"
                        >
                          <span className="fs-6 fw-semibold">{name}</span>
                          <span
                            className="fs14px fw-semibold"
                            style={{ color: color }}
                          >
                            {amount}
                          </span>
                        </div>
                        <ProgressBar percent={percent} strokeColor={color} />
                      </div>
                    ))}
                  </div>
                ))}
              </div>

              <div className="col-lg-6">
                <div className="d-flex flex-column gap-3 rounded-3 border p-3 px-4 mt-3">
                  <div className="d-flex justify-content-between align-items-center">
                    <span className="fs-6 fw-semibold">
                      Uncategorized Transaction
                    </span>
                    <span
                      className="fs14px fw-semibold cursor-pointer"
                      style={{ color: "#1bbb6b" }}
                    >
                      Add Goal
                    </span>
                  </div>

                  <div className="d-flex justify-content-between align-items-center">
                    <div className="d-flex flex-column gap-1">
                      <span
                        className="fs12px fw-medium"
                        style={{ color: "#7D7D7D" }}
                      >
                        Uncategorized Transaction
                      </span>

                      <span
                        className="fs-4 fw-semibold"
                        style={{ color: "#1bbb6b" }}
                      >
                        5 Transaction
                      </span>
                    </div>

                    <Tag
                      tagName={
                        "Please categorise these transactions to make better use of all our tools"
                      }
                      tagStyle={{
                        backgroundColor: "#FFF0F0",
                        color: "#E7040C",
                      }}
                      className={"w-50 fs12px fw-semibold rounded"}
                    />
                  </div>

                  <div className="d-flex flex-column gap-3">
                    <span className="fs-6 fw-semibold">Transaction List</span>

                    <div className="d-flex flex-column gap-2">
                      {uncategorizedTransactionList.map(
                        ({ name, date, amount }, key) => (
                          <div
                            key={key}
                            className="d-flex justify-content-between align-items-center border-bottom p-2"
                          >
                            <span className="fs12px fw-medium">{name}</span>
                            <span
                              className="fs12px fw-medium"
                              style={{ color: "#7D7D7D" }}
                            >
                              {date}
                            </span>
                            <span
                              className="fs12px fw-semibold"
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
            </div>
          </div>
        </div>
      </MainLayout>
    </>
  );
};

export default Overview;
