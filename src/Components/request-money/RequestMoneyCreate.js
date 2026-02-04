import { Input } from "antd";
import { Button1, Select } from "../index";
import TextArea from "antd/es/input/TextArea";
import infoIcon from "../../assets/icons/inforound-icon.png";
import copyIcon from "../../assets/icons/copy-07.png";
import { useNavigate } from "react-router-dom";
const RequestMoneyCreate = () => {
  const navigate = useNavigate();
  return (
    <>
      <div className="row border justify-content-between gap-4 rounded-3 p-3 mt-3 mx-1 ">
        <div className="col-lg-5">
          <div className="d-flex flex-column gap-3">
            <div className="d-flex flex-column gap-2">
              <span className="fs-5 fw-medium">
                Tell us what your request is for
              </span>
              <span className="fs12px" style={{ color: "#7D7D7D" }}>
                We'll create a link someone can use to pay you
              </span>
            </div>

            <div className="d-flex flex-column gap-2">
              <div className="d-flex gap-3 ">
                <div className=" d-flex flex-column gap-2 ">
                  <label className="fs12px">You send</label>
                  <Input
                    className="p-3 w-100"
                    placeholder="5000"
                    value={"100"}
                  />
                </div>
                <div className="d-flex flex-column gap-2 w-75">
                  <label className="fs12px">Currency</label>
                  <Select
                    defaultValue="Australian Dollar AUD"
                    className="p-3 "
                    selectStyle={{ width: "100%" }}
                  />
                </div>
              </div>
              <span className="fs12px" style={{ color: "#7D7D7D" }}>
                Available Balance :{" "}
                <span className="text-black">$2873 AUD</span>
              </span>
            </div>

            <div className="d-flex flex-column gap-2">
              <label className="fs12px">Add a note(optional)</label>
              <TextArea
                className="p-3 rounded-3"
                placeholder="Type a Note"
                autoSize={{ minRows: 3, maxRows: 5 }}
              />
            </div>
          </div>
        </div>

        <div className="col-lg-6">
          <div className="d-flex flex-column gap-3">
            <span className="fs-5 fw-medium">Share your request link</span>

            <div className="d-flex flex-column gap-2">
              <label className="fs12px">Generate link</label>
              <Input
                suffix={<img src={copyIcon} alt="copy" />}
                value={"https://armdw.com/pay/askPOsawkld"}
                className="p-3"
              />
            </div>

            <Button1
              buttonName={"or Generate QR Code"}
              className={"btn-dark  align-self-lg-start"}
            />
          </div>
        </div>

        <div className="px-3 py-0">
          <div
            className="rounded-4 d-flex gap-3  p-3  align-items-center"
            style={{ backgroundColor: "#F7F7F7" }}
          >
            <div>
              <img src={infoIcon} alt="circle" />
            </div>
            <div className="d-flex flex-column gap-1">
              <span className="fw-medium">Please Note!</span>
              <span
                className="fs14px fw-medium pe-3"
                style={{ color: "#4A4A4A" }}
              >
                Give this link to the person paying you. it'll keep working
                untill they pay you or when it expires on 9 March 2023 -
                whichever's sooners. By sharing your link, you accept that some
                of your details will shared too.
              </span>
            </div>
          </div>
        </div>

        <div className="d-flex justify-content-md-end justify-content-center p-2 gap-3 flex-md-nowrap flex-wrap">
          <Button1 buttonName={"Give feedback  "} className={"border"} />
          <Button1
            buttonName={"Done"}
            className={"btn-outline-success px-5 "}
            onClick={() => navigate("/request-money-summary")}
          />
          <Button1 buttonName={"Share Link"} className="btn-dark px-4  " />
        </div>
      </div>
    </>
  );
};

export default RequestMoneyCreate;
