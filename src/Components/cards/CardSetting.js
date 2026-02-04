import { Navbar, ToggleButton, Select, Radio } from "../index";
import MainLayout from "../../layout/MainLayout";
import { Switch } from "antd";
import australiaFlag from "../../assets/Austrailia.png";
import europeFlag from "../../assets/Euro.png";
import newzelandFlag from "../../assets/images/newzelandflag.png";
import usaFlag from "../../assets/USA.png";
import canadaFlag from "../../assets/images/canadaflag.png";
import singaporeFlag from "../../assets/images/singaporeflag.png";
import japanflag from "../../assets/images/japanflag.png";
import hongkongFlag from "../../assets/images/hongkongflag.png";
import ukFlag from "../../assets/images/ukflag.png";
import { HiDotsHorizontal } from "react-icons/hi";
import circle from "../../assets/icons/Ellipse 81.png";
import linkIcon from "../../assets/icons/link-icon.png";
import { useState } from "react";
import checkIcon from "../../assets/icons/check-icon.png";

const CardSetting = () => {
  const [selectedCard, setSelectedCard] = useState({});

  const onCardClick = (key) => {
    setSelectedCard({ key: key, cardDetail: fundingCardDetails[key] });
  };
  const fundingCardDetails = [
    {
      icon: australiaFlag,
      currencyName: "AUD",
      homeCurrency: true,
    },
    {
      icon: canadaFlag,
      currencyName: "CAD",
      homeCurrency: false,
    },
    {
      icon: canadaFlag,
      currencyName: "CAD",
      homeCurrency: false,
    },
    {
      icon: europeFlag,
      currencyName: "EUR",
      homeCurrency: false,
    },
    {
      icon: ukFlag,
      currencyName: "GBP",
      homeCurrency: false,
    },
    {
      icon: hongkongFlag,
      currencyName: "HKD",
      homeCurrency: false,
    },
    {
      icon: japanflag,
      currencyName: "JPY",
      homeCurrency: false,
    },
    {
      icon: newzelandFlag,
      currencyName: "NZD",
      homeCurrency: false,
    },
    {
      icon: singaporeFlag,
      currencyName: "SGD",
      homeCurrency: false,
    },
    {
      icon: usaFlag,
      currencyName: "USD",
      homeCurrency: false,
    },
  ];

  const linkAccountsDetails = [
    {
      currencyDetail: {
        icon: australiaFlag,
        currencyName: "AUD",
      },
      linkAccounts: [
        {
          icon: circle,
          accountName: "Samran Habib-******45",
        },
        {
          icon: circle,
          accountName: "Samran Habib-******45",
        },
      ],
    },
    {
      currencyDetail: {
        icon: usaFlag,
        currencyName: "USD",
      },
      linkAccounts: [
        {
          icon: circle,
          accountName: "Samran Habib-******45",
        },
        {
          icon: circle,
          accountName: "Samran Habib-******45",
        },
      ],
    },
    {
      currencyDetail: {
        icon: europeFlag,
        currencyName: "EUR",
      },
      linkAccounts: [
        {
          icon: circle,
          accountName: "Samran Habib-******45",
        },
        {
          icon: circle,
          accountName: "Samran Habib-******45",
        },
      ],
    },
  ];
  return (
    <>
      {/* <div className="d-flex justify-content-between p-0 ">
          <ToggleButton options={["Summary", "Transactions", "Settings"]} />
          <div className="d-flex gap-3">
            <Select defaultValue="Select Card" className="rounded-pill " />
            <Select
              defaultValue="Quick Actions"
              className="bg-black text-white rounded-5 change-down-icon-white"
              popupClassName="bg-white text-black"
              selectStyle={{ width: "150px" }}
            />
          </div>
        </div> */}

      <div
        className=" gap-2 rounded-3 p-4 mt-3"
        style={{ backgroundColor: "#F7F7F7" }}
      >
        <div className="d-flex gap-3 align-items-center">
          <Switch checked />
          <span className="fw-medium">Automatic conversions</span>
        </div>

        <div>
          <span className="fs12px fw-medium" style={{ color: "#7D7D7D" }}>
            With <span style={{ color: "#1bbb6b" }}>automatic-conversions</span>{" "}
            on, we'll use your home currency to fund the entire transaction (at
            your current Armdw rates) when you have insufficient funds in one of
            the IO cur rencies above.
          </span>
        </div>
      </div>

      <div className="d-flex flex-column  border rounded-3 gap-3 p-3 mt-3">
        <span className="fs-5 fw-medium">Funding</span>

        <div className="d-flex gap-2 px-md-4 flex-wrap justify-content-center justify-content-md-start">
          {fundingCardDetails.map(
            ({ icon, currencyName, homeCurrency }, key) => (
              <div
                className={`d-flex  rounded-3 cursor-pointer  justify-content-between align-items-center ${
                  selectedCard.key === key ? "selected-funding-card" : "border"
                }`}
                style={{
                  width: "200px",
                  padding: "12px",
                  height: "64px",
                }}
                onClick={() => onCardClick(key)}
              >
                <div className="d-flex gap-2 align-items-center">
                  <img src={icon} alt="flag" width={40} height={40} />
                  <div className="d-flex flex-column gap-1">
                    <span className=" fw-medium">{currencyName}</span>
                    {homeCurrency && (
                      <span
                        className="fs12px fw-medium"
                        style={{ color: "#636363" }}
                      >
                        Home Currency
                      </span>
                    )}
                  </div>
                </div>
                {selectedCard.key === key && (
                  <img src={checkIcon} alt="check" width={20} height={20} />
                )}
              </div>
            )
          )}
        </div>
      </div>

      <div className="d-flex flex-column border rounded-3 gap-3 p-3 mt-3">
        <div className="d-flex justify-content-md-between justify-content-center  gap-2 flex-wrap gap-2 flex-lg-nowrap">
          <span className="fs-5 fw-medium">Link Accounts</span>
          <div className="d-flex gap-3">
            <div className="d-flex gap-2">
              <Radio
                accentColor={"green"}
                height={"20px"}
                width={"20px"}
                name={"link-account"}
              />
              <span className="fs14px fw-medium">Link to All Accounts</span>
            </div>
            <div className="d-flex gap-2">
              <Radio
                accentColor={"green"}
                height={"20px"}
                width={"20px"}
                name={"link-account"}
              />
              <span className="fs14px fw-medium">Link to Specific Account</span>
            </div>
          </div>
        </div>
        <div className="d-flex gap-2 px-3 flex-wrap justify-content-center justify-content-md-start">
          {linkAccountsDetails.map(({ currencyDetail, linkAccounts }) => (
            <div
              className="d-flex flex-column  gap-2 border rounded-3"
              style={{ minWidth: "340px", height: "177px" }}
            >
              <div className="d-flex justify-content-between align-items-center border-bottom  p-2 px-3">
                <div className="d-flex gap-2 align-items-center">
                  <img src={currencyDetail.icon} alt="flag" />
                  <span className="fs14px">{currencyDetail.currencyName}</span>
                </div>

                <HiDotsHorizontal color="#1bbb6b" />
              </div>

              {linkAccounts.map((account) => (
                <div className="d-flex justify-content-between align-items-center py-2 px-3">
                  <div className="d-flex gap-2 align-items-center">
                    <img src={account.icon} alt="circle" width={24} />
                    <span className="fs14px">{account.accountName}</span>
                  </div>
                  <img src={linkIcon} className="cursor-pointer" alt="link" />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default CardSetting;
