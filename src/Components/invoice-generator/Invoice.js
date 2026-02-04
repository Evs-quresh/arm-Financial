import { Input } from "antd";
import Mainlayout from "../../layout/MainLayout";
import { Button1, Navbar, Select } from "../index";
import TextArea from "antd/es/input/TextArea";
import { FiPlus } from "react-icons/fi";
import uploadIcon from "../../assets/icons/upload-icon.png";
import menuIcon from "../../assets/icons/menu-icon.png";
import crossIcon from "../../assets/icons/cross-Icon.png";
import { useNavigate } from "react-router-dom";

const Invoice = () => {
  const navigate = useNavigate();
  return (
    <>
      <Mainlayout expand={false}>
        <div>
          <Navbar NavName={"Invoice Generator"} />

          <div className="container mt-5">
            <div className="d-flex justify-content-between align-items-md-center align-items-start">
              <div className="d-flex gap-4 align-items-center w-50 flex-wrap flex-md-nowrap">
                <span className="fs-5 fw-semibold">
                  Business detail information
                </span>
                <Select
                  defaultValue="From template"
                  className="rounded-5 w-auto"
                />
              </div>

              <Select
                defaultValue="Quick Actions"
                className="bg-black text-white rounded-5 change-down-icon-white"
                popupClassName="bg-white text-black"
                selectStyle={{ width: "150px" }}
              />
            </div>

            <div className="row border rounded-3 justify-content-between p-3 mx-1 mt-3">
              <div className="col-lg-5">
                <div className="d-flex flex-column gap-3">
                  <div className="d-flex gap-3 align-items-center">
                    <div className="d-flex flex-column gap-2 w-50">
                      <label className="fs12px">Invoice Number</label>
                      <Input className="p-3" placeholder="invoice123" />
                    </div>
                    <div className="d-flex flex-column gap-2 w-50">
                      <label className="fs12px">Purchase Order</label>
                      <Input className="p-3" placeholder="12345678" />
                    </div>
                  </div>

                  <div className="d-flex flex-column gap-2">
                    <label className="fs12px">Your company Details</label>
                    <TextArea
                      placeholder="invoice123"
                      className="p-3"
                      autoSize={{
                        minRows: 6,
                        maxRows: 6,
                      }}
                    />
                  </div>

                  <div className="d-flex gap-3 align-items-center">
                    <div className="d-flex flex-column gap-2 w-75">
                      <label className="fs12px">Item Description</label>
                      <Input
                        className="p-3"
                        placeholder="eg.Website Design Service"
                      />
                    </div>
                    <div className="d-flex flex-column gap-2 w-25">
                      <label className="fs12px">Discount</label>
                      <Input className="p-3" placeholder="$200" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-lg-6">
                <div className="d-flex flex-column gap-3">
                  <div className="d-flex flex-column gap-2">
                    <label className="fs12px">Avatar</label>
                    <Input
                      className="p-3"
                      suffix={
                        <img
                          src={uploadIcon}
                          alt="upload"
                          className="cursor-pointer"
                        />
                      }
                      placeholder="Upload or drag files here"
                    />
                  </div>

                  <div className="d-flex flex-column gap-2">
                    <label className="fs12px">Bill to</label>
                    <TextArea
                      placeholder="invoice123"
                      className="p-3"
                      autoSize={{
                        minRows: 6,
                        maxRows: 6,
                      }}
                    />
                  </div>

                  <div className="d-flex gap-3 align-items-center">
                    <div className="d-flex flex-column gap-2 w-25">
                      <label className="fs12px">Tax</label>
                      <Input className="p-3" placeholder="$200" />
                    </div>
                    <div className="d-flex flex-column gap-2 w-25">
                      <label className="fs12px">Unit Cost</label>
                      <Input className="p-3" placeholder="$200" />
                    </div>
                    <div className="d-flex flex-column gap-2 w-25">
                      <label className="fs12px">Quantity</label>
                      <Input className="p-3" placeholder="2 page" />
                    </div>
                    <div className="d-flex flex-column gap-2 w-25">
                      <label className="fs12px">Amount</label>
                      <Input className="p-3" placeholder="400" suffix="AUD" />
                    </div>
                    <div className="d-flex flex-column align-items-center mt-4 gap-3">
                      <img
                        src={crossIcon}
                        alt="cancel"
                        width={14}
                        height={14}
                        className="cursor-pointer"
                      />
                      <img
                        src={menuIcon}
                        alt="menu"
                        className="cursor-pointer"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-12 mt-3">
                <div
                  className="d-flex align-items-center justify-content-center p-3 rounded-3 gap-3"
                  style={{ backgroundColor: "#F9F9F9" }}
                >
                  <FiPlus
                    className="fs-4 cursor-pointer"
                    style={{ color: "#1bbb6b" }}
                  />
                  <span className="fs-5 fw-medium" style={{ color: "#1bbb6b" }}>
                    Add item
                  </span>
                </div>
              </div>

              <div className="col-lg-5 mt-3">
                <div className="d-flex flex-column gap-3">
                  <div className="d-flex flex-column gap-2">
                    <label className="fs12px">Currency</label>
                    <Select
                      className="p-3"
                      defaultValue="Australian Dollar (AUD)"
                    />
                  </div>

                  <div className="d-flex flex-column gap-2">
                    <label className="fs12px">Notes/payment Terms</label>
                    <TextArea
                      placeholder="12345678"
                      className="p-3"
                      autoSize={{
                        minRows: 6,
                        maxRows: 6,
                      }}
                    />
                  </div>

                  <div className="d-flex flex-column gap-2">
                    <label className="fs12px">Bank Account Details</label>
                    <TextArea
                      placeholder="invoice123"
                      className="p-3"
                      autoSize={{
                        minRows: 6,
                        maxRows: 6,
                      }}
                    />
                  </div>
                </div>
              </div>

              <div className="col-lg-6 mt-3">
                <div className="d-flex flex-column gap-3">
                  <div className="d-flex gap-3 align-items-center">
                    <div className="d-flex flex-column gap-2 w-50">
                      <label className="fs12px">Invoice Date</label>
                      <Select className="p-3" defaultValue="January 20,2023" />
                    </div>
                    <div className="d-flex flex-column gap-2 w-50">
                      <label className="fs12px">Due Date</label>
                      <Select className="p-3" defaultValue="January 21,2023" />
                    </div>
                  </div>

                  <div className="d-flex justify-content-between align-items-center">
                    <span className="fs14px">Sub total</span>
                    <span className=" fw-bold">0 AUD</span>
                  </div>

                  <div className="d-flex flex-column gap-2">
                    <label className="fs12px">Tax %</label>
                    <Input className="p-3" placeholder="400" suffix={"%"} />
                  </div>
                  <div className="d-flex flex-column gap-2">
                    <label className="fs12px">Discount</label>
                    <Input className="p-3" placeholder="100" suffix={"AUD"} />
                  </div>
                  <div className="d-flex flex-column gap-2">
                    <label className="fs12px">Shipping Fee</label>
                    <Input className="p-3" placeholder="200" suffix={"AUD"} />
                  </div>

                  <div className="d-flex justify-content-between align-items-center">
                    <span className="fw-bold">Total</span>
                    <span className="fs-5 fw-bold" style={{ color: "#1bbb6b" }}>
                      0 AUD
                    </span>
                  </div>
                </div>
              </div>

              <div className="d-flex justify-content-md-end justify-content-center flex-md-nowrap flex-wrap p-2 gap-3">
                <Button1 buttonName={"Save as Template"} className={"border"} />
                <Button1
                  buttonName={"Save as Draft"}
                  className={"btn-outline-success "}
                />
                <Button1
                  buttonName={"Create Invoice"}
                  className="btn-dark px-4"
                  onClick={() => navigate("/invoice-created")}
                />
              </div>
            </div>
          </div>
        </div>
      </Mainlayout>
    </>
  );
};

export default Invoice;
