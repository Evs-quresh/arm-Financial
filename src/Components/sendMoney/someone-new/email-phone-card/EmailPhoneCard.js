import { Input, DatePicker, Switch } from "antd";
import searchIcon from "../../../../assets/icons/search-icon.png";
import { Select, Button1, TagInput } from "../../../index";
import uploadIcon from "../../../../assets/icons/upload-icon.png";
import { useState } from "react";

const EmailPhoneCard = () => {
  const [isChecked, setIsChecked] = useState(true);
  return (
    <>
      <div className="col-lg-5 p-3">
        <div className="d-flex flex-column gap-3">
          <span className="fs-5 fw-medium">Email/Phone/Card</span>

          <div className="d-flex flex-column align-items-center gap-2">
            <Input
              placeholder="Enter Email/Phone/Card"
              prefix={<img src={searchIcon} alt="search" />}
              className="p-3 someone-new-search"
            />
            <span className="fs12px fw-medium" style={{ color: "#7D7D7D" }}>
              recipient not found
            </span>
          </div>

          <div className="d-flex flex-column gap-2 ">
            <label className="fs12px">Name</label>
            <Input placeholder="Recipient's Name" className="p-3" />
          </div>

          <div className="d-flex flex-column gap-2">
            <label className="fs12px">Avatar</label>
            <Input
              className="p-3"
              placeholder="Upload or drag files here"
              suffix={
                <img src={uploadIcon} alt="upload" className="cursor-pointer" />
              }
            />
          </div>

          <div className="d-flex flex-column gap-2">
            <span className="fs12px">Emial</span>
            <Input placeholder="example@gmail.com" className="p-3" />
          </div>

          <div className="d-flex flex-column gap-2">
            <span className="fs12px">Phone Number</span>
            <Input placeholder="XXXX-XXXX-XXXX" className="p-3" />
          </div>
        </div>
      </div>

      <div className="col-lg-6 p-3">
        <div className="d-flex flex-column gap-3">
          <span className="fs-5 fw-medium">Transfer Details</span>

          <div className="d-flex flex-column gap-2">
            <div className="d-flex gap-3 ">
              <div className="d-flex flex-column gap-2 w-75 ">
                <label className="fs12px">Amount you want to send</label>
                <Input className="p-3 w-100" placeholder="0.00" />
              </div>
              <div className="d-flex flex-column gap-2">
                <label className="fs12px">Currency</label>
                <Select
                  defaultValue="AUD"
                  className="p-3 "
                  selectStyle={{ width: "100%" }}
                />
              </div>
            </div>

            <span className="fs12px" style={{ color: "#7D7D7D" }}>
              Available balance : <span className="text-black">$2873 AUD</span>
            </span>
          </div>

          <div className="d-flex flex-column gap-2">
            <div className="d-flex gap-3 ">
              <div className="d-flex flex-column gap-2 w-75">
                <label className="fs12px">Recipients will get</label>
                <Input className="p-3 w-100" placeholder="0.00" />
              </div>
              <div className="d-flex flex-column gap-2">
                <label className="fs12px">Currency</label>
                <Select
                  defaultValue="PKR"
                  className="p-3 "
                  selectStyle={{ width: "100%" }}
                />
              </div>
            </div>
          </div>

          <div className="d-flex flex-column gap-2 mt-2">
            <div className="d-flex justify-content-between align-items-center">
              <span className="fs-5 fw-bold">
                Schedule or set recurring transfer
              </span>
              <Switch onClick={setIsChecked} checked={isChecked} />
            </div>

            <div className="d-flex flex-column gap-3 mt-4">
              <div className="d-flex flex-column gap-2">
                <label className="fs12px">Date</label>
                <DatePicker
                  placeholder="February 28, 2023"
                  className="p-3"
                  disabled={!isChecked}
                />
              </div>
              <div className="d-flex flex-column gap-2">
                <label className="fs12px">Repeat</label>
                <DatePicker
                  placeholder="Monthly (Day 28 of every month)"
                  className="p-3"
                  disabled={!isChecked}
                />
              </div>
              <div className="d-flex flex-column gap-2">
                <label className="fs12px">End date</label>
                <DatePicker
                  placeholder="June 30, 2023"
                  className="p-3"
                  disabled={!isChecked}
                />
              </div>
            </div>
          </div>

          <div className="d-flex flex-column gap-3 mt-3">
            <span className="fs-5 fw-bold">Additional Details</span>
            <div className="d-flex flex-column gap-2 ">
              <label className="fs12px ">Category</label>
              <Select
                defaultValue="Choose Category"
                className="rounded-2 p-3"
              />
            </div>
            <div className="d-flex flex-column gap-2 ">
              <label className="fs12px ">Tags</label>
              <TagInput
                className="border py-3 "
                inputBgColor="transparent"
                tagColor="#1bbb6b"
                tagTextColor="#000"
                limit={10}
                placeholder="Add up to 10 Tags"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="d-flex justify-content-md-end justify-content-between p-2 gap-3">
        <Button1 buttonName={"Invite"} className={"border"} />
        <Button1 buttonName={"Share"} className={"btn-outline-success"} />
        <Button1 buttonName={"Create"} className="btn-dark " />
      </div>
    </>
  );
};

export default EmailPhoneCard;
