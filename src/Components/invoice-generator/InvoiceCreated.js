import MainLayout from "../../layout/MainLayout";
import {
  Button1,
  Button2,
  Checkbox,
  FailedTag,
  Navbar,
  PendingTag,
  Select,
  SuccessTag,
} from "../index";
import logo from "../../assets/images/logo.png";
import Table from "../table/Table";
import EmptyScreen from "../empty-screen/EmptyScreen";
import emptyIcon from "../../assets/images/EmptyInvoice.png";
import sortIcon from "../../assets/icons/sort-icon.png";

const InvoiceCreated = () => {
  const invoiceDetails = [
    {
      name: "INVOICE NUMBER",
      info: "INV-0002",
    },
    {
      name: "INVOICE DATE",
      info: "02 JAN 2023",
    },
    {
      name: "PURCHASE ORDER",
      info: "1234",
    },
    {
      name: "DUE",
      info: "02 JAN 2023",
    },
  ];

  const tableHeaders = ["Description", "Qty", "Price", "Amount"];
  const tableBody = [
    {
      description: "Brand Design",
      qty: "1",
      price: "2000.00",
      amount: "2,000.00",
    },
    {
      description: "Website Design",
      qty: "1",
      price: "2000.00",
      amount: "2,000.00",
    },
    {
      description: "Website development",
      qty: "1",
      price: "2000.00",
      amount: "2,000.00",
    },
  ];

  const totalDetails = [
    {
      name: "Sub total (excl.GST)",
      info: "$6,000.00",
    },
    {
      name: "Tax",
      info: "$0.00",
    },
    {
      name: "Shipping fee",
      info: "$92.00",
    },
    {
      name: "Discount",
      info: "$92.00",
    },
  ];

  const invoiceTableHeader = [
    <Checkbox />,
    "Date and time",
    "Status",
    "Amount",
  ];

  const invoiceTableBody = [
    {
      dateTime: "August 21,2023",
      status: <SuccessTag tagName={"SUCCEED"} />,
      amount: "100 AUD",
    },
    {
      dateTime: "August 21,2023",
      status: <SuccessTag tagName={"SUCCEED"} />,
      amount: "100 AUD",
    },
    {
      dateTime: "August 21,2023",
      status: <PendingTag tagName={"PENDING"} />,
      amount: "100 AUD",
    },
    {
      dateTime: "August 21,2023",
      status: <PendingTag tagName={"PENDING"} />,
      amount: "100 AUD",
    },
    {
      dateTime: "August 21,2023",
      status: <FailedTag tagName={"FAILED"} />,
      amount: "100 AUD",
    },
    {
      dateTime: "August 21,2023",
      status: <PendingTag tagName={"PENDING"} />,
      amount: "100 AUD",
    },
    {
      dateTime: "August 21,2023",
      status: <FailedTag tagName={"FAILED"} />,
      amount: "100 AUD",
    },
    {
      dateTime: "August 21,2023",
      status: <PendingTag tagName={"PENDING"} />,
      amount: "100 AUD",
    },
    {
      dateTime: "August 21,2023",
      status: <SuccessTag tagName={"SUCCEED"} />,
      amount: "100 AUD",
    },
  ];
  return (
    <>
      <MainLayout expand={false}>
        <div>
          <Navbar NavName={"Invoice Generator"} />

          <div className="container mt-5">
            <div className="d-flex justify-content-between align-items-center">
              <span className="fs-5 fw-semibold">Invoice created</span>

              <Select
                defaultValue="Quick Actions"
                className="bg-black text-white rounded-5 change-down-icon-white"
                popupClassName="bg-white text-black"
                selectStyle={{ width: "150px" }}
              />
            </div>

            <div className="row border rounded-3 p-3  mx-1 mt-3 justify-content-between">
              <div className="col-lg-7">
                <div className="d-flex flex-column gap-3 h-100">
                  <span className=" fw-semibold">Send your invoice</span>
                  <div className="d-flex flex-column gap-3 border rounded-3 p-3 mt-2 h-100">
                    <div className="d-flex justify-content-between align-items-center py-3 p-1">
                      <div>
                        <img src={logo} alt="logo" />
                      </div>

                      <span className="fs-5 fw-bolder">INVOICE</span>
                    </div>

                    <div className="d-flex justify-content-between flex-wrap  align-items-center">
                      {invoiceDetails.map(({ name, info }, key) => (
                        <span key={key} className="fs14px w-50 mt-2">
                          {name}: {info}
                        </span>
                      ))}
                    </div>

                    <div className="d-flex justify-content-between align-items-center mt-4">
                      <div className="d-flex flex-column gap-3">
                        <span className="fs14px fw-medium">FROM</span>
                        <div className="d-flex flex-column">
                          <span className="fs14px">BLOCK DESIGN STUDIO</span>
                          <span className="fs14px">REG: 123000123000</span>
                          <span className="fs14px">
                            hi@blockdesign.co | +64 123 1234 123
                          </span>
                        </div>
                      </div>
                      <div className="d-flex flex-column gap-3">
                        <span className="fs14px fw-medium">BILLED TO</span>
                        <div className="d-flex flex-column">
                          <span className="fs14px">BLOCK DESIGN STUDIO</span>
                          <span className="fs14px">REG: 123000123000</span>
                          <span className="fs14px">
                            hi@blockdesign.co | +64 123 1234 123
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4">
                      <Table
                        InvoiceCreatedTable={true}
                        tableBody={tableBody}
                        tableHeaders={tableHeaders}
                      />
                    </div>

                    <div className="d-flex flex-column gap-2 border rounded-3 p-3 align-self-end invoice-created-info-div">
                      {totalDetails.map(({ name, info }, key) => (
                        <div className="d-flex justify-content-between align-items-center">
                          <span className="fs12px">{name}</span>
                          <span className="fs12px">{info}</span>
                        </div>
                      ))}

                      <div className="d-flex justify-content-between align-items-center mt-3">
                        <span className="fs14px fw-bold">
                          Amount due on 20 Jan 2023:
                        </span>
                        <span className="fs14px fw-bold">6,000.00 NZD</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-lg-5">
                <div className="d-flex flex-column gap-1 h-100 ">
                  <div className="d-flex justify-content-between align-items-center ">
                    <span className=" fw-semibold">Similar invoices</span>
                    <Button2
                      buttonName={"Sort"}
                      className={"border"}
                      icon={<img src={sortIcon} alt="sort" />}
                      divClassName={"gap-2"}
                    />
                  </div>

                  {invoiceTableBody.length <= 0 ? (
                    <div className="d-flex align-items-center justify-content-center mt-2 gap-3 border rounded-3 p-3 h-100 ">
                      <EmptyScreen
                        message={"Lorem ipsum dolor sit amet"}
                        heading={"No Similar Invoices"}
                        icon={emptyIcon}
                      />
                    </div>
                  ) : (
                    <Table
                      SimilarInvoicesTable={true}
                      className={"w-100 "}
                      tableBody={invoiceTableBody}
                      tableHeaders={invoiceTableHeader}
                      maxHeight={"130vh"}
                    />
                  )}
                </div>
              </div>

              <div className="d-flex justify-content-md-end justify-content-between p-2 gap-3 mt-4">
                <Button1
                  buttonName={"Send to Email"}
                  className={"btn-outline-success"}
                />
                {invoiceTableBody.length <= 0 && (
                  <Button1 buttonName={"Download PDF"} className={"border"} />
                )}
                <Button1
                  buttonName={"Request Money"}
                  className="btn-dark "
                  // onClick={() => navigate("/invoice-created")}
                />
              </div>
            </div>
          </div>
        </div>
      </MainLayout>
    </>
  );
};

export default InvoiceCreated;
