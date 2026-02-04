import { Input } from "antd";
import Mainlayout from "../../layout/MainLayout";
import { Button1, Checkbox, Navbar, Select } from "../index";
import copyIcon from "../../assets/icons/copy-07.png";
import { useNavigate } from "react-router-dom";

const RequestMoneySummary = () => {
  const navigate = useNavigate();
  const RequestMoneySummaryData = [
    {
      name: "Date",
      info: "9 March 2023",
    },
    {
      name: "Created by",
      info: "Samran Habib",
    },
    {
      name: "Reference",
      info: "21387918",
    },
    {
      name: "Created on",
      info: "7 February 2023",
    },
  ];
  return (
    <>
      <Mainlayout expand={false}>
        <div>
          <Navbar NavName={"Request Money"} />
        </div>

        <div className="container mt-5">
          <div className="d-flex align-items-center justify-content-between">
            <span className="fs-5 fw-semibold">Summary</span>
            <Select
              defaultValue="Quick Actions"
              className="bg-black text-white rounded-5 change-down-icon-white"
              popupClassName="bg-white text-black"
              selectStyle={{ width: "150px" }}
            />
          </div>

          <div className="row border justify-content-between gap-4 rounded-3 p-3 mt-3 mx-1 ">
            <div className="d-flex flex-column gap-1">
              <span className="fs-5 fw-medium">100 AUD</span>
              <span className="fs12px" style={{ color: "#7D7D7D" }}>
                Created 7 February
              </span>
            </div>

            <div className="d-flex flex-wrap  gap-4 justify-content-between align-items-center ">
              {RequestMoneySummaryData.map(({ name, info }, key) => (
                <div
                  className="d-flex flex-column gap-1 "
                  style={{ width: "45%" }}
                >
                  <span className="fs12px" style={{ color: "#7D7D7D" }}>
                    {name}
                  </span>
                  <span className="fs14px fw-medium">{info}</span>
                </div>
              ))}
            </div>

            <div className="d-flex align-items-center flex-wrap  justify-content-between ">
              <div
                className="d-flex flex-column gap-2 "
                style={{ width: "45%" }}
              >
                <label className="fs12px fw-medium">Methods</label>
                <Input className="p-3" placeholder="2 available" />
              </div>
              <div
                className="d-flex flex-column gap-2"
                style={{ width: "45%" }}
              >
                <label className="fs12px fw-medium">Link</label>
                <Input
                  className="p-3"
                  value={"https://armdw.com/pay/aksJPOSaekld"}
                  suffix={
                    <img src={copyIcon} alt="copy" className="cursor-pointer" />
                  }
                />
              </div>
            </div>

            <div className="">
              <Checkbox>Show QR Code</Checkbox>
            </div>

            <div className="d-flex justify-content-md-end justify-content-center gap-3 flex-md-nowrap flex-wrap align-items-center">
              <Button1 buttonName={"Send QR Code"} className={"border"} />
              <Button1
                buttonName={"Send Email"}
                className={"btn-outline-success"}
              />
              <Button1 buttonName={"Share Link"} className={"btn-dark"} />
              <Button1
                buttonName={"Cancel Request"}
                className={"btn-outline-danger"}
                onClick={() => navigate("/request-money")}
              />
            </div>
          </div>
        </div>
      </Mainlayout>
    </>
  );
};

export default RequestMoneySummary;
