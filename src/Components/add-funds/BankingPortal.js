import australiaFlag from "../../assets/images/australia-flag.png";
import { Select, Button1, TagInput } from "../index";
import copyIcon from "../../assets/icons/copy-07.png";
import successIcon from "../../assets/icons/success-icon.png";
import { Input } from "antd";

const BankingPortal = () => {
  const details = [
    {
      name: "Account Name",
      detail: "NORTH ATLANTIC TECHNOLOGIES PTY LTD",
      copy: true,
    },
    {
      name: "IBAN/Account number",
      detail: "92194123",
      copy: true,
    },
    {
      name: "BSB/Routing/Sort Code",
      detail: "018423",
      copy: true,
    },
    {
      name: "Account Location",
      detail: "Australia",
      copy: false,
    },
  ];

  return (
    <>
      <div className="col-lg-5 mb-5  p-3">
        <span className="fs-5 fw-bold">Add Funds Via Banking Portal</span>
        <div className="d-flex flex-column mt-4 gap-2">
          <span className="fs14px">Currency to Top Up</span>
          <Select defaultValue="Austrailian Dollar" className="rounded-2 p-3" />

          <div className="d-flex flex-column gap-3 border rounded-2 p-3">
            <div className="d-flex align-items-center gap-2 ">
              <img src={australiaFlag} alt="austalia-flag" />
              <span className=" fw-semibold">AUD deposit details</span>
            </div>

            {details.map((detail) => (
              <div className="d-flex justify-content-between align-items-center">
                <div className="d-flex flex-column">
                  <span className="fs14px" style={{ color: "#636363" }}>
                    {detail.name}
                  </span>
                  <span className="fs14px fw-bold">{detail.detail}</span>
                </div>
                {detail.copy && (
                  <div className="border rounded-circle p-2 border-success cursor-pointer">
                    <img src={copyIcon} alt="copy-icon" width={20} />
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="d-flex flex-column gap-1">
            <div>
              <label className="fs12px fw-semibold">
                Transaction reference
              </label>
              <Input placeholder="Transaction reference" className="p-3" />
            </div>

            <span
              className="fs12px fw-medium pe-3"
              style={{ color: "#7D7D7D" }}
            >
              Please ensure that you add transaction reference, otherwise funds
              may reach in your account late
            </span>
          </div>

          <div
            className="d-flex rounded-4 p-3 mt-2 gap-2 align-items-center"
            style={{ backgroundColor: "#F7F7F7" }}
          >
            <img
              src={successIcon}
              alt="success-icon"
              width={44}
              className="align-self-start"
            />

            <div className="d-flex flex-column gap-1">
              <span className="fw-medium">
                Local bank transfer are accepted
              </span>
              <span
                className="fs12px fw-medium pe-3"
                style={{ color: "#4A4A4A" }}
              >
                Funds added via local transfer have no fees and should appear
                within one business day. Wire transfers (SWIFT) not supported.
              </span>
            </div>
          </div>

          <Select
            defaultValue="Additional account details"
            className="rounded-2 p-3"
          />
        </div>
      </div>

      <div className="col-lg-6 mb-5  p-3">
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

      <div className="d-flex justify-content-end p-2">
        <Button1 buttonName={"Submit"} className="btn-dark align-self-end" />
      </div>
    </>
  );
};

export default BankingPortal;
