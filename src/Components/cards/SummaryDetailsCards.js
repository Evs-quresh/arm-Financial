import {
  Navbar,
  ToggleButton,
  Select,
  Button1,
  Button2,
  SuccessTag,
} from "../index";
import MainLayout from "../../layout/MainLayout";
import editIcon from "../../assets/icons/edit-icon.png";
import { Input, Modal, Switch } from "antd";
import cardImg from "../../assets/images/biggercard-img.png";
import viewIcon from "../../assets/icons/view-icon.png";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import CardTransaction from "./CardTransaction";

const SummaryDetailsCards = () => {
  const [openModal, setOpenModal] = useState(false);
  const [value, setValue] = useState("Summary");
  const navigate = useNavigate();
  const cardInfo = [
    {
      name: "Card Number",
      info: "•••• •••• •••• 3873",
    },
    {
      name: "Expiry Date",
      info: "•• / •••",
    },
    {
      name: "Security Code",
      info: "•••",
    },
    {
      name: "Purpose",
      info: "Business expenses",
    },
    {
      name: "Billing",
      info: "Level 3, 480 Collin Street Melbourne, VIC, 3000",
    },
    {
      name: "Card Contacts",
      info: "Samran Habib",
    },
  ];
  const cardLimitInfo = [
    {
      name: "Transaction limit",
      info: "25,000,000 USD",
    },
    {
      name: "Approved Limit",
      info: "25,000,000 USD",
    },
    {
      name: "Limit Utilised",
      info: "25,000,000 USD",
    },
    {
      name: "Limit Available",
      info: "25,000,000 USD",
    },
    {
      name: "Daily Limit",
      info: "25,000,000 USD",
    },
    {
      name: "Weekly Limit",
      info: "25,000,000 USD",
    },
    {
      name: "Monthly Limit",
      info: "25,000,000 USD",
    },
  ];
  return (
    <>
      {/* Card Pin Modal */}
      <Modal
        okText="Save"
        width={400}
        title={<p className="text-center">Card PIN</p>}
        okButtonProps={{ className: "bg-black text-white rounded-pill" }}
        cancelButtonProps={{
          className: "rounded-pill",
          style: { borderColor: "#E7040C ", color: "#E7040C" },
        }}
        centered
        open={openModal}
        onCancel={() => setOpenModal(false)}
      >
        <div className="d-flex flex-column gap-3 p-4">
          <div className="d-flex flex-column gap-2">
            <label className="fs12px">Card PIN</label>
            <Select
              options={[
                { name: "Create PIN", value: "create-pin" },
                { name: "Reset PIN", value: "reset-pin" },
                { name: "Forgot PIN", value: "forgot-pin" },
              ]}
              className="p-3 px-4"
            />
          </div>
          <div className="d-flex flex-column gap-2">
            <label className="fs12px">Enter Card PIN</label>
            <Input
              type="password"
              className="p-3"
              placeholder="Enter Card Pin"
            />
          </div>
          <div className="d-flex flex-column gap-2">
            <label className="fs12px">Confirm Card PIN</label>
            <Input
              type="password"
              className="p-3"
              placeholder="Confirm Card Pin"
            />
          </div>
        </div>
      </Modal>

      {value !== "Summary" ? (
        navigate(`/card`)
      ) : (
        <MainLayout expand={false}>
          <div>
            <Navbar NavName={"Cards"} />

            {
              <div className="container mt-5 px-4">
                <div className="d-flex justify-content-md-between p-0 flex-wrap gap-2 justify-content-center">
                  <ToggleButton
                    options={["Summary", "Transactions", "Settings"]}
                    onChange={setValue}
                  />
                  <div className="d-flex gap-3">
                    <Button2
                      buttonName={"Edit"}
                      className={"btn-outline-success px-3"}
                      icon={<img src={editIcon} alt="edit" />}
                      divClassName={"gap-2"}
                    />
                    <Select
                      defaultValue="Select Card"
                      className="rounded-pill"
                    />
                    <Select
                      defaultValue="Quick Actions"
                      className="bg-black text-white rounded-5 change-down-icon-white"
                      popupClassName="bg-white text-black"
                      selectStyle={{ width: "150px" }}
                    />
                  </div>
                </div>

                <div
                  className="row gap-2 rounded-3 p-4 mt-3"
                  style={{ backgroundColor: "#F7F7F7" }}
                >
                  <div className="d-flex gap-3 align-items-center">
                    <Switch checked />
                    <span className="fw-medium">Automatic conversions</span>
                  </div>

                  <div>
                    <span
                      className="fs12px fw-medium"
                      style={{ color: "#7D7D7D" }}
                    >
                      With{" "}
                      <span style={{ color: "#1bbb6b" }}>
                        automatic-conversions
                      </span>{" "}
                      on, we'll use your home currency to fund the entire
                      transaction (at your current Armdw rates) when you have
                      insufficient funds in one of the IO cur rencies above.
                    </span>
                  </div>
                </div>

                <div className="row border rounded-3 p-3 mt-3">
                  <div className="col-lg-6 p-3">
                    <div className="d-flex flex-column gap-4">
                      <div className="d-flex gap-2">
                        <span className="fs-5 fw-medium">Samran Armdw</span>
                        <SuccessTag
                          tagName={"IN USE"}
                          className={"rounded-2"}
                        />
                      </div>
                      <div>
                        <img src={cardImg} alt="card" className="img-fluid" />
                      </div>
                    </div>
                  </div>

                  <div className="col-lg-6 p-3">
                    <div className="d-flex flex-column gap-3">
                      <div className="d-flex flex-md-column flex-wrap card-summary-h  gap-4 mt-5">
                        {cardInfo.map(({ name, info }) => (
                          <div className="d-flex flex-column   gap-1">
                            <span
                              className="fs14px fw-medium"
                              style={{ color: "#636363" }}
                            >
                              {name}
                            </span>
                            <span className="fs14px fw-medium ">{info}</span>
                          </div>
                        ))}
                      </div>

                      <div className="d-flex flex-column gap-2">
                        <label className="fs12px">Account</label>
                        <Select defaultValue="Choose Account" className="p-3" />
                      </div>

                      <div className="d-flex flex-wrap w-75 gap-4 ">
                        <div className="d-flex gap-2">
                          <Switch />
                          <span className="fs14px fw-medium">
                            Allow Internet Use
                          </span>
                        </div>
                        <div className="d-flex gap-2">
                          <Switch />
                          <span className="fs14px fw-medium">
                            Allow POS Use
                          </span>
                        </div>
                        <div className="d-flex gap-2">
                          <Switch />
                          <span className="fs14px fw-medium">
                            Allow ATM Withdrawal
                          </span>
                        </div>
                      </div>

                      <div className="d-flex gap-3 justify-content-between justify-content-md-start">
                        <Button2
                          buttonName={"View Card Detail"}
                          className={"btn-outline-success"}
                          divClassName={"gap-2"}
                          icon={<img src={viewIcon} alt="view" />}
                        />
                        <Button1
                          className={"bg-black text-white"}
                          buttonName={"Card Pin"}
                          onClick={() => setOpenModal(true)}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="row  border rounded-3 p-3 px-4 mt-3">
                  <div className="d-flex justify-content-md-between justify-content-center gap-2 flex-wrap">
                    <div>
                      <span className="fs-5 fw-medium">Manage Card</span>
                    </div>

                    <div className="d-flex gap-3 flex-wrap justify-content-md-start justify-content-center">
                      <Button1
                        buttonName={"Edit Card"}
                        className={"bg-black text-white "}
                      />
                      <Button1
                        buttonName={"Edit Card Contacts"}
                        className={"btn-outline-success"}
                      />
                      <Button1
                        buttonName={"Freeze Card"}
                        className={" border"}
                      />
                      <Button1
                        buttonName={"Cancel Card"}
                        className={"btn-outline-danger"}
                      />
                    </div>
                  </div>
                </div>

                <div className="row border rounded-3 p-3 mt-3 gap-3">
                  <span className="fs-5 fw-medium">Limit Tracker</span>
                  <div
                    className="d-flex  flex-column    gap-3 flex-wrap "
                    style={{ height: "250px" }}
                  >
                    {cardLimitInfo.map(({ name, info }) => (
                      <div className="d-flex flex-column ">
                        <span
                          className="fs14px fw-medium"
                          style={{ color: "#636363" }}
                        >
                          {name}
                        </span>
                        <span className="fs14px fw-medium">{info}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="row border rounded-3  mt-3">
                  <CardTransaction tableName={"Activity"} row={true} />
                </div>
              </div>
            }
          </div>
        </MainLayout>
      )}
    </>
  );
};

export default SummaryDetailsCards;
