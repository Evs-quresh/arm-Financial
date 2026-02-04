import dashboard from "../../assets/icons/dashboard.png";
import beneficiary from "../../assets/icons/beneficiary.png";
import sendMoney from "../../assets/icons/sendmoney.png";
import transaction from "../../assets/icons/transaction.png";
import pending from "../../assets/icons/pending.png";
import wallet from "../../assets/icons/wallet.png";
import bank from "../../assets/icons/bank.png";
import report from "../../assets/icons/report.png";
import amiLogo from "../../assets/icons/AmiLogo.png";
import help from "../../assets/icons/help.png";
import { CreditCardIcon } from "../svg-organizer/SvgOrganizer";
import setting from "../../assets/icons/setting.png";

import { Tooltip } from "antd";

import { useLocation, useNavigate } from "react-router-dom";

const Sidebar = ({ isExpanded = true, onClick, closeButton = false }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const sideBarOptions = [
    {
      icon: <img src={dashboard} alt="home-icon" width={20} height={20} />,
      name: "Dashboard",
      link: "/",
      moreLinks: [],
    },
    {
      icon: <img src={beneficiary} alt="home-icon" width={20} height={20} />,
      name: "Beneficiary",
      link: "/recipient",
      moreLinks: ["/add-recipient"],
    },
    {
      icon: <img src={sendMoney} alt="home-icon" width={20} height={20} />,
      name: "Send Money",
      link: "/new-transfer",
      moreLinks: [],
    },
    {
      icon: <img src={transaction} alt="home-icon" width={20} height={20} />,
      name: "Transaction",
      moreLinks: [],
    },

    {
      icon: <img src={pending} alt="home-icon" width={20} height={20} />,
      name: "Pending Transaction",
      moreLinks: [],
    },

    {
      icon: <img src={wallet} alt="home-icon" width={20} height={20} />,
      name: "Mobile Wallet",
      link: "/wallet",
      moreLinks: [],
    },

    {
      icon: <img src={bank} alt="home-icon" width={20} height={20} />,
      name: "Bank Account",
      moreLinks: [],
    },
    {
      icon: <img src={report} alt="home-icon" width={20} height={20} />,
      name: "Report",
      moreLinks: [],
    },
    {
      icon: <CreditCardIcon color="#4A4A4A" />,
      name: "Card",
      link: "/card",
      moreLinks: [
        "/card-summary",
        "/create-new-card",
        "/create-company-card",
        "/create-company-card2",
      ],
    },
  ];

  const handleSelect = (key) => {
    navigate(sideBarOptions[key].link);
  };

  return (
    <div>
      {isExpanded ? (
        <div
          className="d-flex py-4 px-4 flex-column justify-content-between"
          style={{
            height: "100vh",
            backgroundColor: "#f8f9fb",
          }}
        >
          <div className="d-flex flex-column gap-1">
            <div className="d-flex justify-content-between ">
              <div className="mb-3 d-flex gap-1" onClick={onClick}>
                <img
                  src={amiLogo}
                  alt="logo"
                  width={35}
                  className="cursor-pointer"
                  height={35}
                />
                <h4 className="cursor-pointer">Logoipsum</h4>
              </div>
              {closeButton && (
                <button
                  type="button"
                  class="btn-close"
                  data-bs-dismiss="offcanvas"
                  aria-label="Close"
                ></button>
              )}
            </div>

            {sideBarOptions.map(({ name, icon }, key) => {
              return (
                <div
                  key={key}
                  className={`d-flex align-items-center gap-2 cursor-pointer ${
                    sideBarOptions[key].link === location.pathname ||
                    sideBarOptions[key].moreLinks.includes(location.pathname)
                      ? "active"
                      : "unactive"
                  } ps-2 fs14px rounded-2`}
                  style={{ padding: ".75rem 0" }}
                  onClick={() => handleSelect(key)}
                >
                  {icon}
                  <span className="w-100">{name}</span>
                </div>
              );
            })}
          </div>

          <div className="d-flex flex-column gap-3">
            <div className="d-flex align-items-center gap-2 ps-2 cursor-pointer ">
              <img src={setting} alt="home-icon" width={20} height={20} />
              <span className="w-100 fs14px">Settings</span>
            </div>
            <div className="d-flex align-items-center gap-2 ps-2 cursor-pointer">
              <img src={help} alt="home-icon" width={20} height={20} />
              <span className="w-100 fs14px">Help Center</span>
            </div>
          </div>
        </div>
      ) : (
        <div
          className="d-flex flex-column justify-content-between align-items-center"
          style={{ height: "100vh", backgroundColor: "#f8f9fb" }}
        >
          <div className="d-flex flex-column gap-1 mt-4 ">
            <Tooltip title={"Logoipsum"} placement="right">
              <div className="mb-3 d-flex gap-1">
                <img
                  src={amiLogo}
                  alt="logo"
                  width={35}
                  height={35}
                  className="cursor-pointer"
                  onClick={onClick}
                />
              </div>
            </Tooltip>
            {sideBarOptions.map(({ name, icon }, key) => {
              return (
                <Tooltip title={name} placement="right">
                  <div
                    key={key}
                    className={`d-flex align-items-center  justify-content-center text-center gap-2 cursor-pointer ${
                      sideBarOptions[key].link === location.pathname ||
                      sideBarOptions[key].moreLinks.includes(location.pathname)
                        ? "active"
                        : "unactive"
                    } px-2 rounded-2`}
                    style={{ padding: ".75rem 0" }}
                    onClick={() => handleSelect(key)}
                  >
                    {icon}
                  </div>
                </Tooltip>
              );
            })}
          </div>

          <div className="d-flex flex-column gap-3 mb-3">
            <Tooltip title={"Setting"} placement="right">
              <div className="d-flex align-items-center gap-2 ps-2 cursor-pointer ">
                <img src={setting} alt="home-icon" width={20} height={20} />
              </div>
            </Tooltip>
            <Tooltip title={"Help Center"} placement="right">
              <div className="d-flex align-items-center gap-2 ps-2 cursor-pointer">
                <img src={help} alt="home-icon" width={20} height={20} />
              </div>
            </Tooltip>
          </div>
        </div>
      )}
    </div>
  );
};

export default Sidebar;
