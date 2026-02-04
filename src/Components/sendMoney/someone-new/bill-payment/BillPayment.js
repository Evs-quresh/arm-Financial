import { Button2, Button1, Select, TagInput } from "../../../index";
import reportIcon from "../../../../assets/icons/report-icon.png";
import searchIcon from "../../../../assets/icons/search-icon.png";
import profilePic from "../../../../assets/icons/Ellipse 81.png";
import crossIcon from "../../../../assets/icons/cross-Icon.png";
import { DatePicker, Input, Switch } from "antd";
import { useState } from "react";
import BillPaymentReviewReview from "./BillPaymentReview";
const BillPayment = () => {
  const [index, setIndex] = useState(0);
  const searchResult = [1, 2, 3];
  const [isChecked, setIsChecked] = useState(true);

  return (
    <>
      {index === 0 ? (
        <>
          <div className="d-flex justify-content-between align-items-center">
            <span className="fs-5 fw-medium">Bills Payment</span>
            <Button2
              buttonName={"Request a Biller"}
              className={"btn-outline-success "}
              divClassName={"gap-2 fs12px"}
              icon={<img src={reportIcon} alt="" />}
            />
          </div>

          <div className="col-lg-5 p-3">
            <div className="d-flex flex-column gap-3">
              <div className="d-flex flex-column gap-3">
                <Input
                  placeholder="Search recipients"
                  className="p-3"
                  style={{ borderColor: "#1bbb6b" }}
                  prefix={<img src={searchIcon} alt="search" width={18} />}
                />
                <div
                  className="d-flex flex-column gap-3 overflow-auto"
                  style={{ height: "150px" }}
                >
                  {searchResult.map(() => (
                    <div className="d-flex justify-content-between align-items-center">
                      <div className="d-flex gap-2 ">
                        <div className="rounded-circle">
                          <img
                            className="rounded-circle"
                            src={profilePic}
                            alt="user-img"
                            width={40}
                            height={40}
                          />
                        </div>
                        <div className="d-flex flex-column ">
                          <span className="fs14px fw-medium">
                            Australian Taxation Office
                          </span>
                          <span className="fs12px" style={{ color: "#7D7D7D" }}>
                            aussie@taxation.com
                          </span>
                        </div>
                      </div>
                      <div>
                        <img
                          src={crossIcon}
                          alt="cross"
                          className="cursor-pointer"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="d-flex flex-column gap-2 mt-2">
                <label className="fs12px">Customer/Bill Reference Number</label>
                <Input className="p-3" placeholder="CRN" />
              </div>

              <div className="d-flex gap-3 ">
                <div className="d-flex flex-column gap-2 w-75 ">
                  <label className="fs12px">Bill amount</label>
                  <Input className="p-3 w-100" placeholder="Bill amount" />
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

              <div className="d-flex flex-column gap-2">
                <label className="fs12px">Transfer date</label>
                <DatePicker className="p-3" placeholder="January 26, 2022" />
              </div>
            </div>
          </div>

          <div className="col-lg-6 p-3">
            <div className="d-flex flex-column gap-3">
              <div className="d-flex flex-column gap-2 ">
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

          <div className=" d-flex justify-content-md-end justify-content-between p-2 gap-3">
            <Button1
              buttonName={"Save as Draft"}
              className={"btn-outline-success"}
            />
            <Button1
              buttonName={"Continue"}
              className="btn-dark "
              onClick={() => setIndex(1)}
            />
          </div>
        </>
      ) : (
        <BillPaymentReviewReview onClick={setIndex} />
      )}
    </>
  );
};

export default BillPayment;
