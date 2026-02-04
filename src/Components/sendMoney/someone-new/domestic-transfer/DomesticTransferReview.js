import editRoundIcon from "../../../../assets/icons/edit-rounded-icon.png";
import pakistanFlag from "../../../../assets/images/pakistan.png";
import australiaFlag from "../../../../assets/Austrailia.png";
import addIcon from "../../../../assets/icons/plus.png";
import { Button1, Select, TagInput } from "../../../index";
import checkIcon from "../../../../assets/icons/check-icon.png";
import { Input } from "antd";

const DomesticTransferReview = ({ onClick }) => {
  const domesticTransferReviewDetails = [
    {
      name: "Bank Name",
      info: "National Australia Bank Limited",
    },

    {
      name: "BSB Code",
      info: "086082",
    },
    {
      name: "Account Number",
      info: "12345678",
    },
  ];

  const amountdetails = [
    {
      name: "Amount you want to send",
      icon: australiaFlag,
      info: "22 AUD",
    },
    {
      name: "Trasaction fees",
      info: "10.00 AUD",
    },
    {
      name: "Transaction date",
      info: "January 26, 2022",
    },
  ];
  return (
    <>
      <span className="fs-5 fw-medium">Review Your Transfer</span>

      <div className="col-lg-6 p-3 ">
        <div className="d-flex flex-column gap-3 rounded-3 p-3 border">
          <span className="fs14px fw-medium">Recipients</span>

          <div className="d-flex justify-content-between align-items-center">
            <div className="d-flex gap-2 align-items-center">
              <img src={editRoundIcon} alt="edit" className="cursor-pointer" />
              <span className="fs14px fw-medium">Savannah Nguyen</span>
            </div>
            <div className="d-flex gap-2 align-items-center">
              <img src={pakistanFlag} alt="edit" />
              <span className="fs14px fw-medium">PKR</span>
            </div>
          </div>

          <div className="d-flex flex-column gap-1">
            <hr style={{ color: "#E3E3E3" }} />
            <div className="d-flex flex-column gap-3">
              {domesticTransferReviewDetails.map(({ name, info }) => (
                <div className="d-flex justify-content-between">
                  <span className="fs12px" style={{ color: "#7D7D7D" }}>
                    {name}
                  </span>
                  <span className="fs12px">{info}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="d-flex flex-column gap-2 mt-3">
            {amountdetails.map(({ name, icon, info }) => (
              <div className="d-flex flex-column gap-2">
                <span className="fs12px" style={{ color: "#7D7D7D" }}>
                  {name}
                </span>
                <div className="d-flex gap-2 align-items-center">
                  <span className="fw-medium">{info}</span>
                  {icon && <img src={icon} alt="flag" width={24} height={24} />}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="col-lg-6 p-3">
        <div className="d-flex flex-column gap-3 rounded-3 p-3 border">
          <span className="fs14px fw-medium">Additional Details</span>

          <div className="d-flex flex-column gap-2">
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <label className="fs12px">
                  Email <span style={{ color: "#7D7D7D" }}>(Optional)</span>
                </label>
              </div>
              <div className="d-flex gap-2 align-items-center">
                <span className="fs12px fw-medium" style={{ color: "#1BBB6B" }}>
                  Add Email for future reference
                </span>
                <img
                  src={addIcon}
                  alt="add"
                  className="cursor-pointer"
                  width={16}
                  height={16}
                />
              </div>
            </div>
            <Input className="p-3" placeholder="XXXXXX" />
          </div>

          <div className="d-flex flex-column gap-2">
            <label className="fs12px">
              Transfer Refference{" "}
              <span style={{ color: "#7D7D7D" }}>(Optional)</span>
            </label>

            <Input className="p-3" placeholder="XXXXXX" />
            <span className="fs12px fw-medium" style={{ color: "#7D7D7D" }}>
              Displayed on recipient’s bank statement
            </span>
          </div>

          <div className="d-flex gap-2 align-items-center">
            <img src={checkIcon} alt="check" />
            <span className="fs12px fw-medium">
              Also add recipients to your contact
            </span>
          </div>

          <div className="d-flex flex-column gap-2">
            <label className="fs12px">
              Nickname <span style={{ color: "#7D7D7D" }}>(Optional)</span>
            </label>

            <Input className="p-3" placeholder="XXXXXX" />
            <span className="fs12px fw-medium" style={{ color: "#7D7D7D" }}>
              Nickname are only visible to you and will not be sent to the
              recipients
            </span>
          </div>
        </div>
      </div>

      <div className="col-12 p-3 ">
        <div className="row justify-content-between">
          <span className="fs-5 text-lg-start text-center fw-medium pb-2">
            Additional Details
          </span>
          <div className="col-lg-6">
            <div className="d-flex flex-column gap-2">
              <label className="fs12px">Category</label>
              <Select defaultValue="Choose Category" className="p-3" />
            </div>
          </div>
          <div className="col-lg-6">
            <div className="d-flex flex-column gap-2">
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

      <div className=" d-flex  justify-content-md-end  justify-content-center flex-wrap p-2 gap-3">
        <Button1
          buttonName={"Previous"}
          className={"border"}
          onClick={() => onClick(0)}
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

export default DomesticTransferReview;
