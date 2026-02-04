import { useState } from "react";
import { ToggleButton, Select, Button2, Checkbox } from "../index";
import plusIcon from "../../assets/icons/plus-circle-white.png";
import { Input } from "antd";
import searchIcon from "../../assets/icons/search-icon.png";
import { useNavigate } from "react-router-dom";
import Table from "../table/Table";
import card from "../../assets/images/card.png";

const CardsCompanyEmployes = () => {
  const navigate = useNavigate();
  // Employee Card Data
  const employeeCardTableHeader = [
    <Checkbox />,
    "Type",
    "Purpose",
    "Nickname",
    "Category",
    "Tags",
    "Card Number",
    "Expires In",
    "Status",
  ];
  const employeeCardTableBody = [
    {
      cardType: {
        cardIcon: card,
        type: "Virtual",
      },
      purpose: "Business expenses",
      nickname: "Samran Armdw",
      category: "Rent",
      tags: ["Tag1", "Tag2", "Tag3"],
      cardNumber: ".... 3873",
      expiresIn: "29 Months",
      status: "IN USE",
    },
    {
      cardType: {
        cardIcon: card,
        type: "Virtual",
      },
      purpose: "Business expenses",
      nickname: "Samran Armdw",
      category: "Rent",
      tags: ["Tag1", "Tag2", "Tag3"],
      cardNumber: ".... 3873",
      expiresIn: "29 Months",
      status: "IN USE",
    },
    {
      cardType: {
        cardIcon: card,
        type: "Virtual",
      },
      purpose: "Business expenses",
      nickname: "Samran Armdw",
      category: "Rent",
      tags: ["Tag1", "Tag2", "Tag3"],
      cardNumber: ".... 3873",
      expiresIn: "29 Months",
      status: "IN USE",
    },
    {
      cardType: {
        cardIcon: card,
        type: "Virtual",
      },
      purpose: "Business expenses",
      nickname: "Samran Armdw",
      category: "Rent",
      tags: ["Tag1", "Tag2", "Tag3"],
      cardNumber: ".... 3873",
      expiresIn: "29 Months",
      status: "IN USE",
    },
    {
      cardType: {
        cardIcon: card,
        type: "Virtual",
      },
      purpose: "SWIFBusiness expensesT",
      nickname: "Samran Armdw",
      category: "Rent",
      tags: ["Tag1", "Tag2", "Tag3"],
      cardNumber: ".... 3873",
      expiresIn: "29 Months",
      status: "IN USE",
    },
  ];

  // Company Card
  const companyCardTableBody = [
    {
      cardType: {
        cardIcon: card,
        type: "Virtual",
      },
      purpose: "Business expenses",
      nickname: "Samran Armdw",
      category: "Rent",
      tags: ["Tag1", "Tag2", "Tag3"],
      cardNumber: ".... 3873",
      expiresIn: "29 Months",
      status: "IN USE",
    },
    {
      cardType: {
        cardIcon: card,
        type: "Virtual",
      },
      purpose: "Business expenses",
      nickname: "Samran Armdw",
      category: "Rent",
      tags: ["Tag1", "Tag2", "Tag3"],
      cardNumber: ".... 3873",
      expiresIn: "29 Months",
      status: "IN USE",
    },
    {
      cardType: {
        cardIcon: card,
        type: "Virtual",
      },
      purpose: "Business expenses",
      nickname: "Samran Armdw",
      category: "Rent",
      tags: ["Tag1", "Tag2", "Tag3"],
      cardNumber: ".... 3873",
      expiresIn: "29 Months",
      status: "IN USE",
    },
    {
      cardType: {
        cardIcon: card,
        type: "Virtual",
      },
      purpose: "Business expenses",
      nickname: "Samran Armdw",
      category: "Rent",
      tags: ["Tag1", "Tag2", "Tag3"],
      cardNumber: ".... 3873",
      expiresIn: "29 Months",
      status: "IN USE",
    },
    {
      cardType: {
        cardIcon: card,
        type: "Virtual",
      },
      purpose: "SWIFBusiness expensesT",
      nickname: "Samran Armdw",
      category: "Rent",
      tags: ["Tag1", "Tag2", "Tag3"],
      cardNumber: ".... 3873",
      expiresIn: "29 Months",
      status: "IN USE",
    },
  ];
  const companyCardTableHeader = [
    <Checkbox />,
    "Type",
    "Purpose",
    "Nickname",
    "Category",
    "Tags",
    "Card Number",
    "Expires In",
    "Status",
  ];
  const [selectedTable, setSelectedTable] = useState({
    CompanyCard: true,
    EmployeeCard: false,
    tableBody: companyCardTableBody,
    tableHeaders: companyCardTableHeader,
  });
  const onToggle = (value) => {
    switch (value) {
      case "Company Cards":
        setSelectedTable({
          CompanyCard: true,
          EmployeeCard: false,
          tableBody: companyCardTableBody,
          tableHeaders: companyCardTableHeader,
        });
        break;
      case "Employee Cards":
        setSelectedTable({
          EmployeeCard: true,
          CompanyCard: false,
          tableBody: employeeCardTableBody,
          tableHeaders: employeeCardTableHeader,
        });
        break;

      default:
        setSelectedTable({
          CompanyCard: true,
          EmployeeCard: false,
          tableBody: companyCardTableBody,
          tableHeaders: companyCardTableHeader,
        });
    }
  };
  return (
    <div className="border rounded-4 mt-4  ">
      <div className="d-flex justify-content-md-between p-3 align-items-center gap-2 justify-content-center flex-wrap ">
        <ToggleButton
          options={["Company Cards", "Employee Cards"]}
          onChange={(value) => onToggle(value)}
        />

        <div className="d-flex gap-2 align-items-center justify-content-md-end justify-content-center flex-wrap ">
          <Input
            placeholder="Search"
            value={"Search"}
            className="rounded-5 w-25 py-2"
            prefix={<img src={searchIcon} alt="search" />}
          />

          <Select
            defaultValue="Currency"
            className="rounded-5 py-2"
            selectStyle={{ width: "150px" }}
          />

          <Select
            defaultValue="Purpose"
            className="rounded-5 py-2"
            selectStyle={{ width: "120px" }}
          />

          <Button2
            buttonName={"Create Cards"}
            className={"btn-dark"}
            divClassName={"gap-1"}
            icon={<img src={plusIcon} alt="add" />}
            onClick={() => navigate("/create-new-card")}
          />
        </div>
      </div>

      <hr className="opacity-25"></hr>
      <div className="p-4 pt-1">
        <Table
          className={"w-100"}
          tableHeaders={selectedTable.tableHeaders}
          tableBody={selectedTable.tableBody}
          CompanyCardTable={selectedTable.CompanyCard}
          EmployeeCardTable={selectedTable.EmployeeCard}
          keyNumber1={1}
          keyNumber2={5}
          condition1={"col-2"}
          condition2={""}
        />
      </div>
    </div>
  );
};

export default CardsCompanyEmployes;
