import { DatePicker, Input } from "antd";
import MainLayout from "../../layout/MainLayout";
import {
  Button1,
  Button2,
  Checkbox,
  Navbar,
  Select,
  ProgressBar,
  SmallCircle,
} from "../index";
import searchIcon from "../../assets/icons/search-icon.png";
import importIcon from "../../assets/icons/import-icon.png";
import settingIcon from "../../assets/icons/settings-icon-green.png";
import sortIcon from "../../assets/icons/sort-icon.png";
import cryptoIcon from "../../assets/images/crypto-icon.png";
import creditCardIcon from "../../assets/images/credit-card-icon.png";
import investmentIcon from "../../assets/images/investment-icon.png";
import loanIcon from "../../assets/images/loan-icon.png";
import Table from "../table/Table";
import bankIcon from "../../assets/images/bank-icon.png";
import { useNavigate } from "react-router-dom";
import { VerticalBar } from "../vertical-bar/VerticalBar";

const MyAccounts = () => {
  const navigate = useNavigate();

  const allTableHeader = [
    <Checkbox />,
    "From",
    "Category",
    "Tags",
    "Last Refresh",
    "Amount",
    "",
  ];

  //   Bank Account
  const bankAccountTableBody = [
    {
      from: {
        icon: bankIcon,
        name: "Standard C...",
        info: "NAB Internet",
      },
      category: "Rent",
      tags: ["Tag 1", "Tag 2", "Tag 3"],
      lastRefresh: "8 hours a...",
      amount: "200 AUD",
    },
    {
      from: {
        icon: bankIcon,
        name: "Standard C...",
        info: "NAB Internet",
      },
      category: "Rent",
      tags: ["Tag 1", "Tag 2", "Tag 3"],
      lastRefresh: "8 hours a...",
      amount: "200 AUD",
    },
    {
      from: {
        icon: bankIcon,
        name: "Standard C...",
        info: "NAB Internet",
      },
      category: "Rent",
      tags: ["Tag 1", "Tag 2", "Tag 3"],
      lastRefresh: "8 hours a...",
      amount: "200 AUD",
    },
  ];

  // Crypto
  const cryptoTableBody = [
    {
      from: {
        icon: cryptoIcon,
        name: "Standard C...",
        info: "NAB Internet",
      },
      category: "Rent",
      tags: ["Tag 1", "Tag 2", "Tag 3"],
      lastRefresh: "8 hours a...",
      amount: "200 AUD",
    },
  ];

  // Credit Card
  const creditCardTableBody = [
    {
      from: {
        icon: creditCardIcon,
        name: "Standard C...",
        info: "NAB Internet",
      },
      category: "Rent",
      tags: ["Tag 1", "Tag 2", "Tag 3"],
      lastRefresh: "8 hours a...",
      amount: "200 AUD",
    },
  ];

  // Investment
  const investmentTableBody = [
    {
      from: {
        icon: investmentIcon,
        name: "Standard C...",
        info: "NAB Internet",
      },
      category: "Rent",
      tags: ["Tag 1", "Tag 2", "Tag 3"],
      lastRefresh: "8 hours a...",
      amount: "200 AUD",
    },
    {
      from: {
        icon: investmentIcon,
        name: "Standard C...",
        info: "NAB Internet",
      },
      category: "Rent",
      tags: ["Tag 1", "Tag 2", "Tag 3"],
      lastRefresh: "8 hours a...",
      amount: "200 AUD",
    },
  ];

  // Mortgages & Loans
  const mortgagesLoansTableBody = [
    {
      from: {
        icon: loanIcon,
        name: "Standard C...",
        info: "NAB Internet",
      },
      category: "Rent",
      tags: ["Tag 1", "Tag 2", "Tag 3"],
      lastRefresh: "8 hours a...",
      amount: "200 AUD",
    },
  ];

  const allSections = [
    {
      sectionName: "Bank Accounts",
      tableDetails: {
        tableHeaders: allTableHeader,
        tableBody: bankAccountTableBody,
      },
      subTotal: "600 AUD",
    },
    {
      sectionName: "Cryptos",
      tableDetails: {
        tableHeaders: allTableHeader,
        tableBody: cryptoTableBody,
      },
      subTotal: "200 AUD",
    },
    {
      sectionName: "Credit Cards",
      tableDetails: {
        tableHeaders: allTableHeader,
        tableBody: creditCardTableBody,
      },
      subTotal: "200 AUD",
    },
    {
      sectionName: "Investments",
      tableDetails: {
        tableHeaders: allTableHeader,
        tableBody: investmentTableBody,
      },
      subTotal: "400 AUD",
    },
    {
      sectionName: "Mortgages & Loans",
      tableDetails: {
        tableHeaders: allTableHeader,
        tableBody: mortgagesLoansTableBody,
      },
      subTotal: "200 AUD",
    },
  ];

  return (
    <>
      <MainLayout expand={false}>
        <div>
          <Navbar NavName={"My Accounts"} />

          <div className="container mt-5 ">
            <div className="d-flex justify-content-lg-between gap-2 align-items-center flex-wrap flex-lg-nowrap justify-content-center">
              <span
                className="fs-5 fw-medium"
                style={{ minWidth: "max-content" }}
              >
                Account List
              </span>
              <div className="d-flex align-items-center justify-content-lg-end gap-2 w-100 flex-wrap flex-xl-nowrap justify-content-center">
                <Input
                  prefix={
                    <img src={searchIcon} alt="search" width={14} height={14} />
                  }
                  placeholder="Search"
                  className="rounded-pill w-auto"
                />
                <Button2
                  buttonName={"Sort"}
                  className={"border"}
                  icon={
                    <img src={sortIcon} alt="sort" width={16} height={16} />
                  }
                  divClassName={"gap-2"}
                />
                <Button2
                  buttonName={"Import Manually"}
                  className={"border"}
                  icon={
                    <img src={importIcon} alt="sort" width={16} height={16} />
                  }
                  divClassName={"gap-2"}
                />
                <Button2
                  buttonName={"Manage Connected Services"}
                  className={"btn-outline-success"}
                  icon={
                    <img src={settingIcon} alt="sort" width={16} height={16} />
                  }
                  divClassName={"gap-2"}
                />

                <Select
                  defaultValue="Quick Actions"
                  className="bg-black text-white rounded-5 change-down-icon-white"
                  popupClassName="bg-white text-black"
                  selectStyle={{ width: "150px" }}
                />
              </div>
            </div>

            <div className="row mt-3 justify-content-between ">
              <div className="col-lg-8">
                {allSections.map(
                  ({ sectionName, tableDetails, subTotal }, key) => (
                    <div
                      key={key}
                      className={`d-flex flex-column border rounded-3 ${
                        key !== 0 && "mt-4"
                      }`}
                    >
                      <span className="border-bottom p-3 fs-5 fw-semibold">
                        {sectionName}
                      </span>

                      <div className="p-3">
                        <Table
                          MyAccountTable={true}
                          className={"w-100"}
                          tableBody={tableDetails.tableBody}
                          tableHeaders={tableDetails.tableHeaders}
                          keyNumber1={1}
                          condition1={"col-3"}
                          condition2={""}
                        />
                      </div>

                      <div className="d-flex justify-content-between p-3 align-items-center">
                        <span className="fs14px">SubTotal</span>
                        <span
                          className="fw-semibold"
                          style={{ color: "#1bbb6b" }}
                        >
                          {subTotal}
                        </span>
                      </div>
                    </div>
                  )
                )}
              </div>

              <div className="col-lg-4  border rounded-3 h-auto p-3 ">
                <div className="d-flex  flex-column justify-content-between h-100 gap-4">
                  <div className="d-flex flex-column gap-4">
                    <div className="d-flex align-items-center justify-content-between">
                      <span className="fs-5 fw-semibold">Overview</span>
                      <DatePicker
                        className="rounded-pill"
                        placeholder="custom date"
                      />
                    </div>
                    <div className="d-flex flex-column gap-2">
                      <ProgressBar
                        label={"Assets"}
                        labelClassName="fw-semibold fs13px"
                        percent={75}
                      />
                      <ProgressBar
                        label={"Liabilities"}
                        labelClassName="fw-semibold fs13px"
                        percent={35}
                        strokeColor="#FC555B"
                      />
                    </div>

                    <div className="d-flex flex-column gap-2">
                      <div className="d-flex justify-content-between align-items-center">
                        <div className="d-flex align-items-center gap-2">
                          <SmallCircle />
                          <span className="fs12px fw-medium">Assets</span>
                        </div>

                        <span
                          className="fs12px fw-bold"
                          style={{ color: "#1bbb6b" }}
                        >
                          757 AUD
                        </span>
                      </div>
                      <div className="d-flex justify-content-between align-items-center">
                        <div className="d-flex align-items-center gap-2">
                          <SmallCircle color="#FC555B" />
                          <span className="fs12px fw-medium">Liabilities</span>
                        </div>

                        <span
                          className="fs12px fw-bold"
                          style={{ color: "#FC555B" }}
                        >
                          22 AUD
                        </span>
                      </div>

                      <hr className="w-100 align-self-center opacity-25"></hr>
                      <div className="d-flex justify-content-between align-items-center">
                        <span className="fs12px fw-medium">Net Worth</span>

                        <span
                          className="fs12px fw-bold"
                          style={{ color: "#1bbb6b" }}
                        >
                          743 AUD
                        </span>
                      </div>
                    </div>

                    <div className="h-100 mt-2 ">
                      <VerticalBar yGrid={false} />
                    </div>
                  </div>

                  <div className="d-flex flex-column gap-3 w-100">
                    <Button1
                      buttonName={"Connect New Account"}
                      className={"btn-dark"}
                      onClick={() => navigate("/connect-new-account")}
                    />
                    <Button1
                      buttonName={"Manually Add New Account"}
                      className={"btn-outline-success"}
                    />
                    <Button1
                      buttonName={"Refresh All accounts"}
                      className={"border"}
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

export default MyAccounts;
