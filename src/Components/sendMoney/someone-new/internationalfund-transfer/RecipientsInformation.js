import React from "react";
import { Input } from "antd";
import { Button1, Checkbox, Select } from "../../../index";

const RecipientsInformation = ({ onClick }) => {
  return (
    <>
      <div className="col-lg-6 p-3">
        <div className="d-flex flex-column gap-3">
          <span className="fs-5 fw-medium">Bank Account Details</span>

          <div className="d-flex flex-column gap-2">
            <label className="fs12px">SWIFT/BIC Code</label>
            <Input className="p-3" placeholder="Your swift code" />
          </div>

          <div className="d-flex flex-column gap-2">
            <label className="fs12px">Bank Name</label>
            <Input className="p-3" placeholder="Your bank name" />
          </div>

          <div className="d-flex flex-column gap-2">
            <label className="fs12px">IBAN/Account number</label>
            <Input className="p-3" placeholder="IBAN" />
          </div>

          <div className="d-flex flex-column gap-2">
            <label className="fs12px">Account Name</label>
            <Input className="p-3" placeholder="Your account name" />
          </div>

          <div className="d-flex flex-column gap-2">
            <label className="fs12px">Bank Country</label>
            <Input className="p-3" placeholder="Your bank country" />
          </div>

          <div className="d-flex gap-2 align-items-center">
            <Checkbox>Save as Beneficiary</Checkbox>
          </div>
        </div>
      </div>

      <div className="col-lg-5 p-3">
        <div className="d-flex flex-column gap-3">
          <span className="fs-5 fw-medium">Business Details</span>

          <div className="d-flex flex-column gap-2">
            <label className="fs12px">Business name</label>
            <Input className="p-3" placeholder="Your business name" />
          </div>

          <div className="d-flex flex-column gap-2">
            <label className="fs12px">
              Nickname <span style={{ color: "#7D7D7D" }}>(Optional)</span>
            </label>
            <Input className="p-3" placeholder="Your nickname" />
            <span className="fs12px" style={{ color: "#7D7D7D" }}>
              For your reference only. Nickname are only visible to you and will
              not be sent to recipient
            </span>
          </div>

          <div className="d-flex flex-column gap-2">
            <label className="fs12px">
              Email <span style={{ color: "#7D7D7D" }}>(Optional)</span>
            </label>
            <Input className="p-3" placeholder="example@gmail.com" />
          </div>

          <div className="d-flex flex-column gap-2">
            <label className="fs12px">Country or region</label>
            <Select className="p-3" defaultValue="Select Country" />
          </div>

          <div className="d-flex flex-column gap-2">
            <label className="fs12px">Address</label>
            <Input className="p-3" placeholder="Your address" />
            <span className="fs12px" style={{ color: "#7D7D7D" }}>
              Recipient's address (should not be a PO or GPO box address)
            </span>
          </div>

          <div className="d-flex flex-column gap-2">
            <label className="fs12px">City</label>
            <Input className="p-3" placeholder="Your city" />
          </div>
        </div>
      </div>

      <div className="d-flex justify-content-md-end  justify-content-center flex-wrap p-2 gap-3">
        <Button1
          buttonName={"Previous"}
          className={"border"}
          onClick={() => onClick(0)}
        />
        <Button1
          buttonName={"Save as Draft"}
          className={"btn-outline-success"}
        />
        <Button1
          buttonName={"Continue"}
          className="btn-dark "
          onClick={() => onClick(2)}
        />
      </div>
    </>
  );
};

export default RecipientsInformation;
