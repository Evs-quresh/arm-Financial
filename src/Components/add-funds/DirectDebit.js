import { Select, Button1, Button2, TagInput } from "../index";
import logo from "../../assets/icons/Ellipse 81.png";
import downIcon from "../../assets/icons/chevron-down.png";
import warningIcon from "../../assets/icons/warning-icon.png";
import plusIcon from "../../assets/icons/plus-circle-white.png";
import { DatePicker, Input, Switch } from "antd";
import { useState } from "react";

const DirectDebit = () => {
  const [isChecked, setIsChecked] = useState(true);
  return (
    <>
      <div className="col-lg-5 mb-5  p-3">
        <span className="fs-5 fw-bold">Add Funds Via Direct Debit</span>
        <div className="d-flex flex-column mt-4 gap-2">
          <span className="fs14px">Currency to Top Up</span>
          <Select defaultValue="Austrailian Dollar" className="rounded-2 p-3" />
        </div>

        <div className="d-flex flex-column mt-2">
          <div className="d-flex justify-content-between align-items-center">
            <span className="fs14px">From</span>
            <Button2
              icon={<img src={plusIcon} alt="add" />}
              buttonName={"Bank Account"}
              className={"btn-dark p-1 px-3"}
              divClassName={"gap-2 "}
            />
          </div>

          {/* Temporary */}
          <div className="d-flex justify-content-between align-items-center mt-2 border p-3 rounded-2">
            <div className="d-flex gap-2 align-items-center">
              <img src={logo} alt="logo" />
              <div className="d-flex flex-column ">
                <span className="fw-medium">NAB</span>
                <span className="fs14px fw-medium" style={{ color: "#636363" }}>
                  Account xxxx 9389
                </span>
              </div>
            </div>

            <img src={downIcon} alt="down-icon" width={20} height={20} />
          </div>

          <div className="d-flex gap-3 ">
            <div className="w-75">
              <label className="fs12px">Amount</label>
              <Input className="p-3 w-100" placeholder="5000" value={5000} />
            </div>
            <div>
              <label className="fs12px">Currency</label>
              <Select
                defaultValue="USD"
                className="p-3 "
                selectStyle={{ width: "100%" }}
              />
            </div>
          </div>

          <div
            className="d-flex rounded-4 p-3 gap-2 mt-2 align-items-center"
            style={{ backgroundColor: "#F7F7F7" }}
          >
            <img
              src={warningIcon}
              alt="success-icon"
              width={44}
              className="align-self-start"
            />

            <div className="d-flex flex-column gap-1">
              <span className="fw-medium">Confirm to top up</span>
              <span
                className="fs12px fw-medium pe-3"
                style={{ color: "#4A4A4A" }}
              >
                You are sending 5,000.00 AIJO from 9595 • NAB account to your
                wallet. Please ensure that you have sufficient funds available
                in your Linked Bank Account.
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="col-lg-6 mb-5  p-3">
        <div className="d-flex justify-content-between align-items-center">
          <span className="fs-5 fw-bold">
            Schedule or set recurring transfer
          </span>
          <Switch onClick={setIsChecked} checked={isChecked} />
        </div>

        <div className="d-flex flex-column gap-3 mt-4">
          <div className="d-flex flex-column gap-2">
            <label className="fs12px">Date</label>
            <DatePicker className="p-3" disabled={!isChecked} />
          </div>
          <div className="d-flex flex-column gap-2">
            <label className="fs12px">Repeat</label>
            <DatePicker className="p-3" disabled={!isChecked} />
          </div>
          <div className="d-flex flex-column gap-2">
            <label className="fs12px">End date</label>
            <DatePicker className="p-3" disabled={!isChecked} />
          </div>
        </div>

        <div className="d-flex flex-column mt-4">
          <span className="fs-5 fw-bold">Additional Details</span>
          <div className="d-flex flex-column gap-2 mt-4">
            <label className="fs12px ">Category</label>
            <Select defaultValue="Choose Category" className="rounded-2 p-3" />
          </div>
          <div className="d-flex flex-column gap-2 mt-4">
            <label className="fs12px ">Tags</label>
            <TagInput
              className="border py-3"
              inputBgColor="transparent"
              tagColor="#1bbb6b"
              tagTextColor="#000"
              limit={10}
              placeholder="Add up to 10 Tags"
            />
          </div>
        </div>
      </div>

      <div className="d-flex justify-content-md-end justify-content-between p-2 gap-3">
        <Button1
          buttonName={"Save as Draft"}
          className={"btn-outline-success"}
        />
        <Button1 buttonName={"Submit"} className="btn-dark " />
      </div>
    </>
  );
};

export default DirectDebit;
