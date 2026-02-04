import BalanceCard from "../balancecard/BalanceCard";
import AustrailiaFlag from "../../assets/Austrailia.png";
import USAFlag from "../../assets/USA.png";
import EuroFlag from "../../assets/Euro.png";
import ChinaFlag from "../../assets/China.png";
import { Select } from "../index";
import { SmallUpArrow } from "../svg-organizer/SvgOrganizer";

const TotalAvailableBalanceSection = () => {
  const balanceCardData = [
    {
      curenncyName: "Austrailian Dollar",
      amount1: "$15,000.00",
      amount2: "2,1950.99",
      percentage1: "23%",
      percentage2: 80,
      flagIcon: AustrailiaFlag,
    },

    {
      curenncyName: "United State Dollar",
      amount1: "$ 20,000.00",
      amount2: "2,1950.99",
      percentage1: "23%",
      percentage2: 80,
      flagIcon: USAFlag,
    },
    {
      curenncyName: "Euro",
      amount1: "€ 30,000.00",
      amount2: "2,1950.99",
      percentage1: "23%",
      percentage2: 80,
      flagIcon: EuroFlag,
    },
    {
      curenncyName: "Chinese Yuan",
      amount1: "¥ 10,000.00",
      amount2: "2,1950.99",
      percentage1: "23%",
      percentage2: 80,
      flagIcon: ChinaFlag,
    },
    {
      curenncyName: "Austrailian Dollar",
      amount1: "$15,000.00",
      amount2: "2,1950.99",
      percentage1: "23%",
      percentage2: 80,
      flagIcon: AustrailiaFlag,
    },

    {
      curenncyName: "United State Dollar",
      amount1: "$ 20,000.00",
      amount2: "2,1950.99",
      percentage1: "23%",
      percentage2: 80,
      flagIcon: USAFlag,
    },
    {
      curenncyName: "Euro",
      amount1: "€ 30,000.00",
      amount2: "2,1950.99",
      percentage1: "23%",
      percentage2: 80,
      flagIcon: EuroFlag,
    },
    {
      curenncyName: "Chinese Yuan",
      amount1: "¥ 10,000.00",
      amount2: "2,1950.99",
      percentage1: "23%",
      percentage2: 80,
      flagIcon: ChinaFlag,
    },
  ];
  const options = [
    { name: "AUD", value: "aud" },
    { name: "USD", value: "usd" },
    { name: "EJR", value: "ejr" },
    { name: "CNY", value: "cny" },
  ];

  return (
    <div className="d-flex flex-column p-3 gap-2 mt-4 h-100">
      <div className="d-flex gap-2 gap-md-5 flex-md-nowrap  justify-content-center justify-content-md-start flex-wrap">
        <h4>
          Total Available Balance
          <span className="fs-6 ms-3" style={{ color: "#7D7D7D" }}>
            (in All Currencies)
          </span>
        </h4>
        <div className="d-flex gap-2 align-items-center">
          <Select className="rounded-pill" options={options} />

          <span className="fw-semibold fs-5">$2.124,45</span>
          <div
            className="d-flex gap-1 align-items-center fs-6"
            style={{ color: "#1BBB6B" }}
          >
            <span>
              <SmallUpArrow />
            </span>
            <span>23%</span>
          </div>
        </div>
      </div>
      <div className="d-flex flex-nowrap overflow-auto gap-2 py-3   ">
        {balanceCardData.map((data) => {
          return <BalanceCard cardData={data} />;
        })}
      </div>
    </div>
  );
};

export default TotalAvailableBalanceSection;
