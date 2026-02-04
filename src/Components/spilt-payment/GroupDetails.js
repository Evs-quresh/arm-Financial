import recieptCheckIcon from "../../assets/icons/reciept-check.png";
import plusWhiteIcon from "../../assets/icons/plus-circle-white.png";
import rectangleIcon from "../../assets/images/Qrscan-Icon.png";
import editIcon from "../../assets/icons/edit-icon.png";
import { Button1, Button2, ProgressBar } from "../index";
import { Input, Switch } from "antd";
import sIcon from "../../assets/temp-icons/s-icon.png";
import aIcon from "../../assets/temp-icons/a-icon.png";
import mIcon from "../../assets/temp-icons/m-icon.png";
import tripToEuropeIcon from "../../assets/temp-icons/trip-to-europe-icon.png";
import AmountProgressBar from "../progress-bar/AmountProgressBar";
import { useNavigate } from "react-router-dom";

const GroupDetails = ({ setIndex }) => {
  const navigate = useNavigate();
  const details = [
    {
      info: (
        <span className="fs14px fw-medium" style={{ color: "#7D7D7D" }}>
          Samran (You) paid{" "}
          <span className="fw-semibold" style={{ color: "#FC3C42" }}>
            $250
          </span>{" "}
          owes <span className="fw-semibold">$1025</span>
        </span>
      ),
      icon: sIcon,
    },
    {
      info: (
        <span className="fs14px fw-medium" style={{ color: "#7D7D7D" }}>
          Meleachi owes{" "}
          <span className="fw-semibold" style={{ color: "#FC3C42" }}>
            $250
          </span>{" "}
          to <span className="fw-semibold">Samran</span>
        </span>
      ),
      icon: mIcon,
    },
    {
      info: (
        <span className="fs14px fw-medium" style={{ color: "#7D7D7D" }}>
          Sandra owes{" "}
          <span className="fw-semibold" style={{ color: "#FC3C42" }}>
            $250
          </span>{" "}
          to <span className="fw-semibold">Samran</span>
        </span>
      ),
      icon: sIcon,
    },
    {
      info: (
        <span className="fs14px fw-medium" style={{ color: "#7D7D7D" }}>
          Anders owes{" "}
          <span className="fw-semibold" style={{ color: "#FC3C42" }}>
            $250
          </span>{" "}
          to <span className="fw-semibold">Samran</span>
        </span>
      ),
      icon: aIcon,
    },
    {
      info: (
        <span className="fs14px fw-medium" style={{ color: "#7D7D7D" }}>
          ALexandra owes{" "}
          <span className="fw-semibold" style={{ color: "#FC3C42" }}>
            $250
          </span>{" "}
          to <span className="fw-semibold">Samran</span>
        </span>
      ),
      icon: aIcon,
    },
    {
      info: (
        <span className="fs14px fw-medium" style={{ color: "#7D7D7D" }}>
          Sandra paid{" "}
          <span className="fw-semibold" style={{ color: "#1bbb6b" }}>
            $250
          </span>{" "}
          to <span className="fw-semibold">Samran</span> on 8 Feb 23
        </span>
      ),
      icon: sIcon,
    },
    {
      info: (
        <span className="fs14px fw-medium" style={{ color: "#7D7D7D" }}>
          Anders paid{" "}
          <span className="fw-semibold" style={{ color: "#1bbb6b" }}>
            $250
          </span>{" "}
          to <span className="fw-semibold">Samran</span> on 9 Feb 23
        </span>
      ),
      icon: aIcon,
    },
  ];

  const noteComments = [
    {
      name: "Car Rental",
      info: "$1000,(Samran, Anders, Maleachi,Alexandra)",
    },
    {
      name: "Tax",
      info: "Samran-$200, Anders-$200, Maleachi-$200, Alexandra-$200",
    },
    {
      name: "Tips",
      info: "Samran-$200, Anders-$200, Maleachi-$200, Alexandra-$200",
    },
  ];

  const groupBalanceDetail = [
    {
      name: "Samran (You)",
      icon: sIcon,
      amount: "$1000",
      getback: true,
    },
    {
      name: "Sandra",
      icon: sIcon,
      amount: "$250",
      getback: false,
    },
    {
      name: "Meleachi",
      icon: mIcon,
      amount: "$250",
      getback: false,
    },
    {
      name: "Alexandra",
      icon: aIcon,
      amount: "$250",
      getback: false,
    },
    {
      name: "Anders",
      icon: aIcon,
      amount: "$250",
      getback: false,
    },
  ];

  const tripDetails = [
    {
      month: "JAN",
      percent: 35,
      amount: "$1250,00",
    },
    {
      month: "FEB",
      percent: 65,
      amount: "$1250,00",
    },
    {
      month: "MAR",
      percent: 25,
      amount: "$1250,00",
    },
    {
      month: "APR",
      percent: 90,
      amount: "$1250,00",
    },
    {
      month: "MAY",
      percent: 35,
      amount: "$1250,00",
    },
    {
      month: "JUN",
      percent: 55,
      amount: "$1250,00",
    },
    {
      month: "JUL",
      percent: 70,
      amount: "$1250,00",
    },
    {
      month: "AUG",
      percent: 45,
      amount: "$1250,00",
    },
    {
      month: "SEP",
      percent: 55,
      amount: "$1250,00",
    },
    {
      month: "OCT",
      percent: 20,
      amount: "$1250,00",
    },
    {
      month: "NOV",
      percent: 40,
      amount: "$1250,00",
    },
    {
      month: "DEC",
      percent: 75,
      amount: "$1250,00",
    },
  ];
  return (
    <>
      <div className="col-lg-8">
        <div className="d-flex flex-column border rounded-3 gap-3 mt-3">
          <div className="d-flex justify-content-between  align-items-center p-3 px-4 border-bottom flex-wrap gap-2 gap-md-0">
            <span className="fs-5 fw-semibold">My Friend</span>

            <div className="d-flex gap-2 align-items-center ">
              <Button2
                buttonName={"Settle Up"}
                icon={<img src={recieptCheckIcon} alt="" />}
                className={"btn-outline-success"}
                onClick={() => navigate("/settleup")}
              />
              <Button2
                buttonName={"Add Expense"}
                icon={<img src={plusWhiteIcon} alt="add" />}
                className={"btn-dark"}
                divClassName={"gap-2"}
                onClick={() => navigate("/add-expenses")}
              />
            </div>
          </div>

          <div className="d-flex flex-column gap-3 border rounded m-3 mx-4">
            <div className="d-flex justify-content-md-between align-items-center p-3 px-4 border-bottom flex-wrap flex-md-nowrap gap-md-0 gap-2 justify-content-center">
              <div className="d-flex gap-2 align-item-center">
                <div className="align-self-center">
                  <img src={tripToEuropeIcon} alt="" width={44} />
                </div>
                <div className="d-flex flex-column ">
                  <span className="fs-6 fw-semibold">
                    Winter Trip To Europe
                  </span>
                  <span
                    className="fs12px fw-semibold"
                    style={{ color: "#7D7D7D" }}
                  >
                    Created 7 February
                  </span>
                </div>
              </div>

              <div className="d-flex gap-3 align-items-center ">
                <div className="d-flex flex-column ">
                  <span
                    className="fs12px fw-semibold align-self-end"
                    style={{ color: "#7D7D7D" }}
                  >
                    You Paid
                  </span>
                  <span className="fs-6 fw-semibold">$1025,00</span>
                </div>
                <div className="d-flex flex-column ">
                  <span
                    className="fs12px fw-semibold align-self-end"
                    style={{ color: "#7D7D7D" }}
                  >
                    You Lent
                  </span>
                  <span
                    className="fs-6 fw-semibold"
                    style={{ color: "#1bbb6b" }}
                  >
                    $850,00
                  </span>
                </div>
              </div>
            </div>

            <div className="d-flex justify-content-md-between justify-content-start gap-md-0 gap-3 align-items-center p-3 px-4 flex-wrap">
              <div className="d-flex gap-3 align-items-center">
                <div>
                  <img src={rectangleIcon} alt="" width={100} />
                </div>
                <div className="d-flex flex-column ">
                  <span className="fs14px " style={{ color: "#7D7D7D" }}>
                    Winter Trip To Europe
                  </span>
                  <span className="fs-5 fw-semibold mb-2">$2500</span>
                  <span className="fs14px" style={{ color: "#7D7D7D" }}>
                    Created 7 February
                  </span>
                </div>
              </div>

              <Button2
                buttonName={"Edit Expenses"}
                icon={<img src={editIcon} alt="" />}
                className={"btn-outline-success"}
              />
            </div>

            <div className="d-flex gap-5 align-items-center p-3 px-4 flex-wrap flex-md-nowrap">
              <div className="d-flex flex-column gap-2">
                {details.map(({ info, icon }, key) => (
                  <div key={key} className="d-flex align-items-center gap-2">
                    <img
                      src={icon}
                      alt=""
                      width={40}
                      className="rounded-circle"
                    />
                    {info}
                  </div>
                ))}
              </div>

              <div className="d-flex flex-column gap-2 align-self-start">
                <div className="d-flex flex-column gap-2 ">
                  <span className="fs12px" style={{ color: "#7D7D7D" }}>
                    Notes and comments
                  </span>
                  <div
                    className="d-flex flex-column  rounded-3 p-3"
                    style={{ backgroundColor: "#EDF8F3" }}
                  >
                    {noteComments.map(({ name, info }, key) => (
                      <span key={key} className="fs13px">
                        {name}: <span style={{ color: "#7D7D7D" }}>{info}</span>{" "}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="d-flex flex-column gap-2">
                  <label className="fs12px">Comments</label>

                  <Input.TextArea
                    className="p-3"
                    placeholder="Add Comments"
                    autoSize={{ minRows: 2, maxRows: 4 }}
                  />
                </div>

                <div className="align-self-end">
                  <Button1 className={"btn-dark"} buttonName={"Post Comment"} />
                </div>
              </div>
            </div>

            <div className="px-4 p-3">
              <AmountProgressBar />
            </div>
          </div>
        </div>
      </div>

      <div className="col-lg-4">
        <div className="d-flex flex-column gap-3 mt-3">
          <div className="d-flex flex-column border rounded-3 gap-3 ">
            <div className="d-flex justify-content-between align-items-center border-bottom p-3 px-4">
              <span className="fs-5 fw-semibold">Group Balance</span>
              <div className="d-flex gap-2 align-items-center">
                <span className="fs12px" style={{ color: "#7D7D7D" }}>
                  Simplify debts
                </span>
                <Switch defaultChecked={true} />
              </div>
            </div>

            <div className="d-flex flex-column gap-3  mx-4 border rounded-3 p-3 px-4">
              {groupBalanceDetail.map(
                ({ name, icon, getback, amount }, key) => (
                  <div key={key} className="d-flex align-items-center gap-2">
                    <div className="align-self-center ">
                      <img
                        src={icon}
                        alt=""
                        width={34}
                        className="rounded-circle"
                      />
                    </div>

                    <div className="d-flex flex-column">
                      <span className="fs14px fw-semibold">{name}</span>
                      <span
                        className="fs12px fw-medium"
                        style={{ color: "#7D7D7D" }}
                      >
                        {getback ? "Get back" : " Owes"}{" "}
                        <span
                          className="fw-semibold"
                          style={{
                            color: `${getback ? "#1bbb6b" : "#FC3C42"}`,
                          }}
                        >
                          {amount}
                        </span>
                      </span>
                    </div>
                  </div>
                )
              )}
            </div>

            <div className="p-3 px-4 w-100">
              <Button1
                buttonName={"View Details"}
                className={"btn-outline-success w-100"}
                onClick={() => setIndex(1)}
              />
            </div>
          </div>

          <div className="d-flex flex-column border rounded-3 gap-3 p-3 px-4">
            <span className="fs12px" style={{ color: "#7D7D7D" }}>
              Spending by category
            </span>

            <span className="fs-6 fw-semibold">
              My Friends: Winter Trip to Europe
            </span>

            <div className="d-flex flex-column gap-2">
              {tripDetails.map(({ month, percent, amount }) => (
                <div className="d-flex justify-content-between align-items-center">
                  <span className="fs12px" style={{ color: "#7D7D7D" }}>
                    {month}
                  </span>
                  <div className="w-50">
                    <ProgressBar
                      percent={percent}
                      width={"auto"}
                      strokeWidth={20}
                    />
                  </div>

                  <span className="fs12px">{amount}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default GroupDetails;
