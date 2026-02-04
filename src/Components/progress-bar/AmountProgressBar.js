import { SmallCircle } from "../index";
import "../../style/rangeBar.css";

const AmountProgressBar = ({
  data = [
    {
      name: "You",
      amount: 350,
      paid: true,
    },
    {
      name: "Maleachi",
      amount: 700,
      paid: true,
    },
    {
      name: "Sandra",
      amount: 350,
      paid: false,
    },
    {
      name: "Alexandra",
      amount: 700,
      paid: false,
    },
    {
      name: "Anders",
      amount: 350,
      paid: false,
    },
  ],
  total = 2450,
  labelName = "Trip To Europe",
}) => {
  const labels = [
    { name: "Paid", color: "#1BBB6B" },
    { name: "Not Paid", color: "#F7A64F" },
  ];

  let paidAmount = 0;
  let unpaidAmount = 0;

  function addCommas(n) {
    return "$" + n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  }

  return (
    <>
      <div className="d-flex flex-column gap-4 w-100">
        <div className="d-flex align-items-center justify-content-between">
          <span className="fs-6 fw-semibold">{labelName}</span>
          <div className="d-flex gap-3 align-items-center">
            {labels.map(({ name, color }, key) => (
              <div key={key} className="d-flex gap-2 align-items-center ">
                <SmallCircle color={color} />
                <span className="fs12px fw-medium" style={{ color: color }}>
                  {name}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div
          className="d-flex rounded-pill w-100 position-relative"
          style={{ left: "4%" }}
        >
          {data.map(({ name, paid, amount }, key) => {
            if (paid) {
              paidAmount += amount;
            } else {
              unpaidAmount += amount;
            }
            return (
              <>
                <div
                  key={key}
                  className="d-flex flex-column gap-2 position-relative"
                  style={{
                    zIndex: 100 - key,
                    right: `${key === 0 ? 0 : key * 1.5}%`,
                    width: `${(amount / total) * 100}%`,
                  }}
                >
                  <span
                    className="fs12px text-center"
                    style={{ color: "#7d7d7d" }}
                  >
                    {name}
                  </span>
                  <span
                    className={`text-center border border-black  rangebar-rounded  w-100 text-white ${
                      !(key === 0) && "rounded-start-0"
                    } `}
                    style={{
                      backgroundColor: paid ? "#1bbb6b" : "#F7A64F",
                      fontSize: "14px",
                    }}
                  >
                    ${amount}
                  </span>
                </div>
              </>
            );
          })}
        </div>

        <div className="d-flex justify-content-between align-items-center">
          <span className=" fs12px fw-semibold" style={{ color: "#7D7D7D" }}>
            Total:{" "}
            <span className=" fs14px text-black">{addCommas(total)}</span>
          </span>
          <span className="fs12px fw-semibold" style={{ color: "#7D7D7D" }}>
            Paid:{" "}
            <span className="fs14px" style={{ color: "#1bbb6b" }}>
              {addCommas(paidAmount)}
            </span>
          </span>
          <span className="fs12px fw-semibold" style={{ color: "#7D7D7D" }}>
            Remaining:{" "}
            <span className="fs14px" style={{ color: "#F7A64F" }}>
              {addCommas(unpaidAmount)}
            </span>
          </span>
        </div>
      </div>
    </>
  );
};

export default AmountProgressBar;
