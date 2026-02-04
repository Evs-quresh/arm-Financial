import { Button2, Checkbox } from "../Components";
import { CiCirclePlus } from "react-icons/ci";
import { FaExchangeAlt } from "react-icons/fa";
import { BsSend } from "react-icons/bs";
import { useNavigate } from "react-router-dom";
import Table from "../Components/table/Table";
import icon1 from "../assets/Austrailia.png";
import icon2 from "../assets/USA.png";
import icon3 from "../assets/Euro.png";
import icon4 from "../assets/China.png";
import icon5 from "../assets/images/canadaflag.png";

const Wallet2 = () => {
  const navigate = useNavigate();

  const tableHeaders = [
    <Checkbox />,
    "Currency",
    "Global Account",
    "Tags",
    "Category",
    "Avail. Balance",
    "Action",
  ];

  const tableBody = [
    {
      currencyData: {
        icon: icon1,
        currencyName: "AUD",
        currencyType: "Austrailian Dollar",
      },
      category: "Rent",
      tags: ["Tag1", "Tag2", "Tag3"],
      globalAccount: "2 Active",
      availableBalance: "22.65 AUD",
      accountNumber: "12345678",
    },
    {
      currencyData: {
        icon: icon2,
        currencyName: "USD",
        currencyType: "United State Dollar",
      },
      category: "Rent",
      tags: ["Tag1", "Tag2", "Tag3"],
      globalAccount: "2 Active",
      availableBalance: "145.00 AUD",
      accountNumber: "87654321",
    },
    {
      currencyData: {
        icon: icon3,
        currencyName: "EUR",
        currencyType: "Euro",
      },
      category: "Rent",
      tags: ["Tag1", "Tag2", "Tag3"],
      globalAccount: "0 Active",
      availableBalance: "0.00 AUD",
      accountNumber: "13579246",
    },
    {
      currencyData: {
        icon: icon4,
        currencyName: "CNY",
        currencyType: "Chinese Yuan",
      },
      category: "Rent",
      tags: ["Tag1", "Tag2", "Tag3"],
      globalAccount: "1 Active",
      availableBalance: "45.60 AUD",
      accountNumber: "24681357",
    },
    {
      currencyData: {
        icon: icon5,
        currencyName: "CAD",
        currencyType: "Canadian Dollar",
      },
      category: "Rent",
      tags: ["Tag1", "Tag2", "Tag3"],
      globalAccount: "2 Active",
      availableBalance: "145.00 AUD",
      accountNumber: "18273645",
    },
  ];

  return (
    <>
      <div className="border rounded-4 mt-4  ">
        <div className="d-flex justify-content-between p-3 align-items-center gap-5 flex-wrap">
          <div className="d-flex gap-3 align-items-center flex-grow-1 ">
            <span className="fw-bold fs-5">Total Balance Equivalent</span>
            <span className="fw-bold fs-5">22.65</span>
            <select className="form-select w-25 rounded-5">
              <option value="1">AUD</option>
              <option value="2">USD</option>
              <option value="3">EJR</option>
              <option value="4">CNY</option>
            </select>
          </div>

          <div className="d-flex gap-2 align-items-center flex-wrap justify-content-md-start justify-content-center ">
            <Button2
              className={"border"}
              divClassName={"gap-2"}
              icon={<CiCirclePlus className="fs-5" />}
              buttonName={"Add Funds"}
              onClick={() => navigate("/add-funds")}
            />
            <Button2
              className={"border"}
              divClassName={"gap-2"}
              icon={<CiCirclePlus className="fs-5" />}
              buttonName={"Add Currency"}
            />
            <Button2
              className={"border"}
              divClassName={"gap-2"}
              icon={<FaExchangeAlt className="fs-6" />}
              buttonName={"Convert"}
              onClick={() => navigate("/convert")}
            />
            <Button2
              icon={<BsSend className="fs-6" />}
              style={{ background: "#000", fontSize: "14px" }}
              divClassName={"gap-2"}
              buttonName={"Send Money"}
              className={" text-white "}
              onClick={() => {
                navigate("/new-transfer");
              }}
            />
          </div>
        </div>

        <hr className="opacity-25"></hr>
        <div className="p-4 pt-1">
          <Table
            tableHeaders={tableHeaders}
            tableBody={tableBody}
            keyNumber1={1}
            className={"w-100"}
            condition1={"col-3"}
            condition2={""}
            WalletTable2={true}
          />
        </div>
      </div>
    </>
  );
};

export default Wallet2;
