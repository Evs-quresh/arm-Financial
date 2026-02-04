import { Switch } from "antd";
import { Button1, Button2, Checkbox } from "../index";
import { BellIcon } from "../svg-organizer/SvgOrganizer";
import Table from "../table/Table";
import { useNavigate } from "react-router-dom";
import sIcon from "../../assets/temp-icons/s-icon.png";
import aIcon from "../../assets/temp-icons/a-icon.png";
import mIcon from "../../assets/temp-icons/m-icon.png";

const GroupBalanceDetails = () => {
  const navigate = useNavigate();
  const groupBalanceTableHeaders = [
    <Checkbox />,
    "Account",
    "Category",
    "Tags",
    "Description",
    "Action",
  ];

  const groupBalanceTableBody = [
    {
      accountInfo: {
        icon: sIcon,
        name: "Samran (You)",
        amount: "$1000",
      },
      category: "Rent",
      tags: ["Tag1", "Tag2", "Tag3"],
      description: (
        <span className="fs14px" style={{ color: "#7D7D7D" }}>
          <span className="fw-semibold">Sandra</span> owes you{" "}
          <span className="fw-semibold">$250</span>,
          <span className="fw-semibold">Maleachi</span> owes you{" "}
          <span className="fw-semibold">$250</span>,{" "}
          <span className="fw-semibold">Alexandra</span> owes you{" "}
          <span className="fw-semibold">$250</span>,{" "}
          <span className="fw-semibold">Anders</span> owes you{" "}
          <span className="fw-semibold">$250</span>{" "}
        </span>
      ),
      you: true,
    },
    {
      accountInfo: {
        icon: sIcon,
        name: "Sandra",
        amount: "$250",
      },
      category: "Rent",
      tags: ["Tag1", "Tag2", "Tag3"],
      description: (
        <span className="fs14px" style={{ color: "#7D7D7D" }}>
          Sandra owes <span className="fw-semibold">$250</span> to{" "}
          <span className="fw-semibold">Samran</span>{" "}
        </span>
      ),
      you: false,
    },
    {
      accountInfo: {
        icon: mIcon,
        name: "Maleachi",
        amount: "$250",
      },
      category: "Rent",
      tags: ["Tag1", "Tag2", "Tag3"],
      description: (
        <span className="fs14px" style={{ color: "#7D7D7D" }}>
          Maleachi owes <span className="fw-semibold">$250</span> to{" "}
          <span className="fw-semibold">Samran</span>{" "}
        </span>
      ),
      you: false,
    },
    {
      accountInfo: {
        icon: aIcon,
        name: "Alexandra",
        amount: "$250",
      },
      category: "Rent",
      tags: ["Tag1", "Tag2", "Tag3"],
      description: (
        <span className="fs14px" style={{ color: "#7D7D7D" }}>
          Alexandra owes <span className="fw-semibold">$250</span> to{" "}
          <span className="fw-semibold">Samran</span>{" "}
        </span>
      ),
      you: false,
    },
    {
      accountInfo: {
        icon: aIcon,
        name: "Anders",
        amount: "$250",
      },
      category: "Rent",
      tags: ["Tag1", "Tag2", "Tag3"],
      description: (
        <span className="fs14px" style={{ color: "#7D7D7D" }}>
          Anders owes <span className="fw-semibold">$250</span> to{" "}
          <span className="fw-semibold">Samran</span>{" "}
        </span>
      ),
      you: false,
    },
  ];
  return (
    <>
      <div className="col-12">
        <div className="d-flex flex-column gap-3 mt-3 border rounded-3">
          <div className="d-flex justify-content-md-between justify-content-center gap-md-0 gap-2 align-items-center px-4 p-3 border-bottom flex-wrap">
            <span className="fs-5 fw-semibold">Group Balance</span>

            <div className="d-flex gap-3 align-items-center flex-wrap justify-content-center">
              <div className="d-flex gap-2 align-items-center">
                <span className="fs12px" style={{ color: "#7D7D7D" }}>
                  Simplify debts
                </span>
                <Switch defaultChecked={true} />
              </div>

              <Button2
                buttonName={"Send Reminder"}
                icon={<BellIcon />}
                className={"btn-outline-success"}
                divClassName={"gap-2"}
                onClick={() => navigate("/reminder")}
              />
              <Button1 buttonName={"Request Payment"} className={"btn-dark"} />
            </div>
          </div>

          <div className="px-4 p-3">
            <Table
              tableBody={groupBalanceTableBody}
              tableHeaders={groupBalanceTableHeaders}
              GroupBalanceTable={true}
              className={"w-100"}
              keyNumber1={4}
              condition1={"col-3"}
              condition2={""}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default GroupBalanceDetails;
