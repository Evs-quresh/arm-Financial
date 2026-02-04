import MainLayout from "../../layout/MainLayout";
import { Navbar, Select, Button2, Checkbox } from "../index";
import { Input } from "antd";
import searchIcon from "../../assets/icons/search-icon.png";
import plusIcon from "../../assets/icons/plus-circle-white.png";
import { TfiDownload } from "react-icons/tfi";
import { useNavigate } from "react-router-dom";
import Table from "../table/Table";
import ijCorpIcon from "../../assets/temp-icons/ijcorp-icon.png";

const Recipient = () => {
  const navigate = useNavigate();
  const tableHeaders = [
    <Checkbox />,
    "Recipient Name",
    "Category",
    "Tags",
    "Purpose",
    "Method",
    "Currency",
    "Type",
    "Country",
    "Identifier",
  ];

  const tableBody = [
    {
      recipientData: {
        icon: ijCorpIcon,
        recipientName: "IJ Corp",
        recipientinfo: "IJ Connects",
      },
      category: "Rent",
      tags: ["Tag1", "Tag2", "Tag3"],
      purpose: "Lorem",
      method: "SWIFT",
      currency: "AUD",
      type: "Local",
      country: "Taiwan",
      identifier: "Account Number",
    },
    {
      recipientData: {
        icon: ijCorpIcon,
        recipientName: "IJ Corp",
        recipientinfo: "IJ Connects",
      },
      category: "Rent",
      tags: ["Tag1", "Tag2", "Tag3"],
      purpose: "Lorem",
      method: "SWIFT",
      currency: "AUD",
      type: "International",
      country: "Australia",
      identifier: "IBAN",
    },
    {
      recipientData: {
        icon: ijCorpIcon,
        recipientName: "IJ Corp",
        recipientinfo: "IJ Connects",
      },
      category: "Rent",
      tags: ["Tag1", "Tag2", "Tag3"],
      purpose: "Lorem",
      method: "SWIFT",
      currency: "AUD",
      type: "Bill Payment",
      country: "India",
      identifier: "Account Number",
    },
    {
      recipientData: {
        icon: ijCorpIcon,
        recipientName: "IJ Corp",
        recipientinfo: "IJ Connects",
      },
      category: "Rent",
      tags: ["Tag1", "Tag2", "Tag3"],
      purpose: "Lorem",
      method: "SWIFT",
      currency: "AUD",
      type: "International",
      country: "Pakistan",
      identifier: "Account Number",
    },
    {
      recipientData: {
        icon: ijCorpIcon,
        recipientName: "IJ Corp",
        recipientinfo: "IJ Connects",
      },
      category: "Rent",
      tags: ["Tag1", "Tag2", "Tag3"],
      purpose: "Lorem",
      method: "SWIFT",
      currency: "AUD",
      type: "International",
      country: "Pakistan",
      identifier: "IBAN",
    },
  ];
  return (
    <>
      <MainLayout expand={false}>
        <div>
          <Navbar NavName={"Recipients"} />

          <div className="container mt-5">
            <div className="d-flex justify-content-between ">
              <span className="fw-bold fs-5">Recipients List</span>
              <Select
                defaultValue="Quick Actions"
                className="bg-black text-white rounded-5 change-down-icon-white"
                popupClassName="bg-white text-black"
                selectStyle={{ width: "150px" }}
              />
            </div>

            <div className="border rounded-3 mt-4  ">
              <div className="d-flex justify-content-between flex-column flex-md-row p-3 align-items-center  gap-md-0 gap-3">
                <span className="fw-bold fs-5 ">Recipients</span>
                <div className="d-flex gap-2 align-items-center w-75 justify-content-center justify-content-md-end flex-wrap  ">
                  <Input
                    placeholder="Search"
                    value={"Search"}
                    className="rounded-5 w-50 py-2"
                    prefix={<img src={searchIcon} alt="search" />}
                  />

                  <Button2
                    buttonName={"New Recipients"}
                    onClick={() => navigate("/add-recipient")}
                    className={"btn-dark"}
                    divClassName={"gap-1"}
                    icon={<img src={plusIcon} alt="add" />}
                  />

                  <Button2
                    buttonName={"Export"}
                    className={"btn-outline-success"}
                    divClassName={"gap-1"}
                    icon={<TfiDownload className="fs-6" />}
                  />
                </div>
              </div>

              <hr className="opacity-25"></hr>
              <div className="p-4 pt-1">
                <Table
                  className={"w-100"}
                  tableBody={tableBody}
                  tableHeaders={tableHeaders}
                  keyNumber1={1}
                  keyNumber2={3}
                  condition1={"col-3"}
                  condition2={""}
                  RecipientsTable={true}
                />
              </div>
            </div>
          </div>
        </div>
      </MainLayout>
    </>
  );
};

export default Recipient;
