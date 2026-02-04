import MainLayout from "../../layout/MainLayout";
import {
  Button1,
  Navbar,
  ProgressBar,
  Select,
  SmallCircle,
  // Tag,
} from "../index";
import { VerticalBar } from "../vertical-bar/VerticalBar";
import leftArrow from "../../assets/icons/chevron-left.png";
import {
  BankIcon,
  BuildingIcon,
  CoinInHandIcon,
  CreditCardIcon,
  NoteIcon,
  TruckIcon,
  WavyNoteIcon,
} from "../svg-organizer/SvgOrganizer";
import { HiDotsHorizontal } from "react-icons/hi";

const OverviewDetail = () => {
  const totalAssetsDetails = [
    {
      name: "Bank Accounts",
      amount: "10,000 AUD",
      icon: <BankIcon />,
    },
    {
      name: "Super & Investment",
      amount: "167,893 AUD",
      icon: <CoinInHandIcon />,
    },
    {
      name: "Properties",
      amount: "583,000 AUD",
      icon: <BuildingIcon color="#1bbb6b" />,
    },
    {
      name: "Vehicles",
      amount: "0 AUD",
      icon: <TruckIcon />,
    },
    {
      name: "Cash",
      amount: "0 AUD",
      icon: <NoteIcon color="#1bbb6b" />,
    },
    {
      name: "Other Assets",
      amount: "1,500 AUD",
      icon: <HiDotsHorizontal color="#1bbb6b" width={20} />,
    },
  ];

  const totalLiabilitiesDetails = [
    {
      name: "Credit Card Debt",
      amount: "-1,011 AUD",
      icon: <CreditCardIcon />,
    },
    {
      name: "Loans & Mortage",
      amount: "-21,090 AUD",
      icon: <WavyNoteIcon />,
    },
  ];
  const budgetInfo = [
    {
      name: "Total Assets",
      color: "#1bbb6b",
      amount: "757,078 AUD",
      percent: 60,
      detail: totalAssetsDetails,
    },
    {
      name: "Total Liabilities",
      color: "#FC555B",
      amount: "-22,101 AUD",
      percent: 60,
      detail: totalLiabilitiesDetails,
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
                <span className="fs-5 fw-semibold">Net Worth</span>
                <Select
                  defaultValue="Quick Actions"
                  className="bg-black text-white rounded-5 change-down-icon-white"
                  popupClassName="bg-white text-black"
                  selectStyle={{ width: "150px" }}
                />
              </div>

              <div className="col-12">
                <div className="d-flex flex-column gap-3 rounded-3 border mt-3">
                  <div className="d-flex justify-content-between align-items-center border-bottom p-3 px-4">
                    <span className="fs-5 fw-semibold">Net Worth History</span>
                    <div className="d-flex gap-2 align-items-center">
                      <span
                        className=" fw-semibold"
                        style={{ color: "#1bbb6b" }}
                      >
                        122.65
                      </span>
                      <Select
                        defaultValue="AUD"
                        options={[
                          {
                            name: "AUD",
                            value: "AUD",
                          },
                          {
                            name: "EUR",
                            value: "EUR",
                          },
                          {
                            name: "CNY",
                            value: "CNY",
                          },
                        ]}
                        className="rounded-pill w-auto py-1"
                      />
                    </div>
                  </div>

                  <div className="p-3 px-4 border rounded-3  m-5">
                    <VerticalBar
                      label={[
                        "JAN",
                        "FEB",
                        "MAR",
                        "APR",
                        "MAY",
                        "JUN",
                        "JUL",
                        "AUG",
                        "SEP",
                        "OCT",
                        "NOV",
                        "DEC",
                      ]}
                      legendSize={12}
                      barChartData={[
                        {
                          label: "You",
                          data: [
                            "Jan",
                            "Feb",
                            "Mar",
                            "Apr",
                            "May",
                            "Jun",
                            "Jul",
                            "Aug",
                            "Sep",
                            "Oct",

                            "Nov",
                            "Dec",
                          ].map(() => Math.floor(Math.random() * 1250000)),

                          backgroundColor: "#1BBB6B",
                          borderRadius: 4,
                          borderSkipped: false,
                        },
                      ]}
                      displayLegends={false}
                    />
                  </div>
                </div>
              </div>

              <div className="col-lg-8 ">
                <div className="d-flex flex-column gap-3 rounded-3 border mt-3 h-100">
                  <div className="border-bottom p-3 px-4 fs-5 fw-semibold">
                    Budget
                  </div>

                  {budgetInfo.map(
                    ({ name, amount, detail, color, percent }, key) => (
                      <div
                        key={key}
                        className="d-flex flex-column gap-3 p-3  m-3 mx-4 border rounded-3"
                      >
                        <div className="d-flex flex-column gap-1">
                          <div className="d-flex justify-content-between align-items-center">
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

                        <div className="d-flex flex-column gap-3">
                          <span className="fs-6 fw-medium">Detail</span>

                          {detail.map(({ name, icon, amount }, key) => (
                            <div
                              key={key}
                              className="d-flex justify-content-between align-items-center border-bottom pb-2"
                            >
                              <div className="d-flex gap-2 align-items-center">
                                <img src={leftArrow} alt="left" />
                                {icon}
                                <span className="fs14px fw-semibold">
                                  {name}
                                </span>
                              </div>

                              <span
                                className="fs14px fw-semibold"
                                style={{ color: color }}
                              >
                                {amount}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )
                  )}
                </div>
              </div>

              <div className="col-lg-4">
                <div className="d-flex flex-column justify-content-between  gap-3 mt-3 border rounded-3 p-3 px-4 h-100">
                  <div className="d-flex flex-column gap-3">
                    <span className="fs-5 fw-medium">Overview</span>
                    {budgetInfo.map(({ name, color, amount }, key) => (
                      <div
                        key={key}
                        className={`d-flex justify-content-between align-items-center ${
                          key === budgetInfo.length - 1 && "border-bottom pb-3"
                        }`}
                      >
                        <div className="d-flex gap-2 align-items-center">
                          <SmallCircle color={color} />
                          <span className="fs14px fw-semibold">{name}</span>
                        </div>

                        <span
                          className="fs14px fw-semibold"
                          style={{ color: color }}
                        >
                          {amount}
                        </span>
                      </div>
                    ))}

                    <div className="d-flex justify-content-between align-items-center">
                      <span
                        className="fs13px fw-semibold"
                        style={{ color: "#7D7D7D" }}
                      >
                        Net Worth
                      </span>
                      <span className="fs-6 fw-semibold ">734,977 AUD</span>
                    </div>
                  </div>

                  <Button1
                    buttonName={"Refresh All Accounts"}
                    className={"btn-outline-success"}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </MainLayout>
    </>
  );
};

export default OverviewDetail;
