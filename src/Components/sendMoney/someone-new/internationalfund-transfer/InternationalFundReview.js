import { Select, Button1, TagInput } from "../../../index";
import refreshIcon from "../../../../assets/icons/refresh-icon.png";
import downIcon from "../../../../assets/icons/chevron-down.png";
import australiaFlag from "../../../../assets/Austrailia.png";

import circle from "../../../../assets/icons/Ellipse 81.png";

const InternationalFundReview = ({ onClick }) => {
  const internationalFundReviewDetails = [
    {
      name: "Amount you want to send",
      info: "22 AUD",
      icon: australiaFlag,
    },
    {
      name: "Balance Before the below transaction",
      info: "4580 AUD",
    },
    {
      name: "Balance After the below transaction",
      info: "4320 AUD",
    },
    {
      name: "Transaction fess",
      info: "10.00 AUD",
    },
  ];

  const reviewDetails = [
    {
      name: "Bank Name",
      info: "CTC BANK CO.LTD",
    },
    {
      name: "SWIFT/BIC Code",
      info: "CTCBTWTF045",
    },
    {
      name: "Account number",
      info: "12345678",
    },
    {
      name: "BSB/Routing/Sort Code",
      info: "12345678",
    },
    {
      name: "IBAN",
      info: "AU14 2004 1010 0505 0001",
    },
    {
      name: "Country",
      info: "Australia",
    },
    {
      name: "Reference",
      info: "Invoice number 345678",
    },
    {
      name: "Purpose",
      info: "Freight",
    },
    {
      name: "Transfer date",
      info: "January 26,2022",
    },
  ];
  return (
    <>
      <div className="d-flex align-items-center justify-content-md-end justify-content-center mt-2  mb-2">
        <div className="d-flex flex-column gap-1">
          <div className="d-flex align-items-center gap-1">
            <span className="fs12px" style={{ color: "#7D7D7D" }}>
              Exchange rate
            </span>
            {/* Vertical Line */}
            <span
              style={{ color: "#7D7D7D" }}
              className="d-flex fs12px align-items-center justify-content-center"
            >
              |
            </span>
            <span className="fs12px" style={{ color: "#7D7D7D" }}>
              Today at 1.56 Pm
            </span>
            <img src={refreshIcon} alt="refresh" className="cursor-pointer" />
          </div>
          <div className="d-flex align-items-center gap-1 justify-content-end">
            <span className="fs14px fw-semibold">
              1 AUD = <span style={{ color: "#1bbb6b" }}>0.690124 USD</span>
            </span>
            <img src={downIcon} alt="down" className="cursor-pointer" />
          </div>
        </div>
      </div>

      <div className="d-flex flex-column gap-3">
        <span className="fs-5 fw-medium">Review</span>
        <div className="d-flex flex-column  intl-rev-h gap-3 flex-wrap ">
          {internationalFundReviewDetails.map(({ name, icon, info }) => (
            <div className="d-flex flex-column gap-2">
              <span className="fs12px fw-medium" style={{ color: "#7D7D7D" }}>
                {name}
              </span>
              <div className="d-flex align-items-center gap-2">
                <span className=" fw-medium">{info}</span>
                {icon && <img src={icon} alt="flag" width={24} height={24} />}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="col-12 p-3 ">
        <div className="d-flex flex-column gap-3 border rounded-3 p-3">
          <div className="d-flex flex-column gap-2">
            <span className="fs12px" style={{ color: "#7D7D7D" }}>
              Net amount you want to send
            </span>
            <div className="d-flex gap-2 align-items-center">
              <span className="fs14px fw-medium">8.28 USD</span>
              <img src={australiaFlag} alt="flag" width={22} height={22} />
            </div>
          </div>

          <div className="d-flex justify-content-between  align-items-center">
            <div className="d-flex flex-column gap-2">
              <span className="fs12px" style={{ color: "#7D7D7D" }}>
                Recipients
              </span>
              <div className="d-flex align-items-center gap-2">
                <img src={circle} alt="circle" />
                <div className="d-flex flex-column ">
                  <span className="fs14px fw-medium">
                    ID Analyzer - Sopohos Partner
                  </span>
                  <span
                    className="fs12px fw-medium"
                    style={{ color: "#7D7D7D" }}
                  >
                    Taiwan (China)
                  </span>
                </div>
              </div>
            </div>

            <div className="d-flex flex-column gap-2 w-50">
              <span className="fs12px" style={{ color: "#7D7D7D" }}>
                Method
              </span>
              <Select defaultValue="Swift" className="p-3 w-100" />
            </div>
          </div>

          <hr className="opacity-25" />

          <div className="d-flex flex-column gap-3">
            {reviewDetails.map(({ name, info }) => (
              <div className="d-flex justify-content-between">
                <span className="fs12px fw-medium" style={{ color: "#7D7D7D" }}>
                  {name}
                </span>
                <span className="fs12px fw-medium">{info}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="col-12 p-3">
        <div className="d-flex flex-column gap-3">
          <span className="fs-5 fw-medium">Additional Details</span>

          <div className="row ">
            <div className="col-lg-6 d-flex flex-column gap-2  ">
              <label className="fs12px">Category</label>
              <Select defaultValue="Select Category" className="p-3" />
            </div>
            <div className=" col-lg-6 d-flex flex-column gap-2 ">
              <label className="fs12px">Tags</label>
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

      <div className="d-flex justify-content-md-end  justify-content-center flex-wrap p-2 gap-3">
        <Button1
          buttonName={"Previous"}
          className={"border"}
          onClick={() => onClick(1)}
        />
        <Button1
          buttonName={"Save as Draft"}
          className={"btn-outline-success"}
        />
        <Button1 buttonName={"Create"} className="btn-dark " />
      </div>
    </>
  );
};

export default InternationalFundReview;
