import qrScanIcon from "../../assets/images/Qrscan-Icon.png";
import { Button2 } from "../index";

const QrPay = () => {
  return (
    <>
      <div className="d-flex flex-column align-items-center justify-content-center gap-3 h-100">
        <div>
          <img src={qrScanIcon} alt="icon" />
        </div>
        <span className="fs-5 fw-bold text-center">QR Payment</span>
        <span
          className="fs14px w-25 fw-medium text-center"
          style={{ color: "#7D7D7D" }}
        >
          Lorem ipsum dolor sit amet, consectetur adipiscing elit
        </span>

        <div className="custom-div">
          <Button2 buttonName={"Scan QR"} className={"btn-dark"} />
        </div>
      </div>
    </>
  );
};

export default QrPay;
