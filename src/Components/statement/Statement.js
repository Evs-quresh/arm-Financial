import MainLayout from "../../layout/MainLayout";
import { Checkbox, Navbar, Select, ToggleButton } from "../index";
import Table from "../table/Table";
import billToIcon from "../../assets/images/bill -to.png";
import billFromIcon from "../../assets/images/from.png";

const Statement = () => {
  const tableHeaders = [
    <Checkbox />,
    "From",
    "Billed To",
    "Invoice Number",
    "Date and time",
    "Amount",
    "Category",
    "Tags",
    "Action",
  ];

  const tableBody = [
    {
      billFrom: {
        icon: billFromIcon,
        name: "V DESIGN ST...",
      },
      billTo: {
        icon: billToIcon,
        name: "BLOK DESIGN...",
      },
      invoiceNo: "INV-0002",
      dateTime: "August 21,2...",
      amount: "$200",
      category: "Rent",
      tags: ["tag1", "tag2"],
    },
    {
      billFrom: {
        icon: billFromIcon,
        name: "V DESIGN ST...",
      },
      billTo: {
        icon: billToIcon,
        name: "BLOK DESIGN...",
      },
      invoiceNo: "INV-0002",
      dateTime: "August 21,2...",
      amount: "$200",
      category: "Rent",
      tags: ["tag1", "tag2"],
    },
    {
      billFrom: {
        icon: billFromIcon,
        name: "V DESIGN ST...",
      },
      billTo: {
        icon: billToIcon,
        name: "BLOK DESIGN...",
      },
      invoiceNo: "INV-0002",
      dateTime: "August 21,2...",
      amount: "$200",
      category: "Rent",
      tags: ["tag1", "tag2"],
    },
    {
      billFrom: {
        icon: billFromIcon,
        name: "V DESIGN ST...",
      },
      billTo: {
        icon: billToIcon,
        name: "BLOK DESIGN...",
      },
      invoiceNo: "INV-0002",
      dateTime: "August 21,2...",
      amount: "$200",
      category: "Rent",
      tags: ["tag1", "tag2"],
    },
    {
      billFrom: {
        icon: billFromIcon,
        name: "V DESIGN ST...",
      },
      billTo: {
        icon: billToIcon,
        name: "BLOK DESIGN...",
      },
      invoiceNo: "INV-0002",
      dateTime: "August 21,2...",
      amount: "$200",
      category: "Rent",
      tags: ["tag1", "tag2"],
    },
  ];
  return (
    <MainLayout expand={false}>
      <div>
        <Navbar NavName={"Statement"} />

        <div className="container mt-5">
          <div className="d-flex justify-content-between align-items-center">
            <span className="fs-5 fw-semibold">Statement Details</span>
            <Select
              defaultValue="Quick Actions"
              className="bg-black text-white rounded-5 change-down-icon-white"
              popupClassName="bg-white text-black"
              selectStyle={{ width: "150px" }}
            />
          </div>

          <div className="border rounded-3  mt-3">
            <div className=" d-flex justify-content-md-start justify-content-center p-4 border-bottom align-items-center">
              <ToggleButton
                options={["My Invoice", "My Customers", "My Report"]}
              />
            </div>

            <div className="p-4 pt-1">
              <Table
                className={"w-100"}
                tableBody={tableBody}
                tableHeaders={tableHeaders}
                StatementTable={true}
                keyNumber1={1}
                condition1={"col-2"}
                condition2={""}
              />
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default Statement;
