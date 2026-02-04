import { Button2 } from "../index";
import qrCodeIcon from "../../assets/images/Qrcode-icon.png";

const QrReceive = () => {
  return (
    <div className="d-flex flex-column align-items-center justify-content-center gap-3 h-100">
      <div>
        <img src={qrCodeIcon} alt="icon" className="img-fluid" />
      </div>
      <span className="fs-5 fw-bold text-center">Scan QR Code</span>
      <span
        className="fs14px w-25 fw-medium text-center"
        style={{ color: "#7D7D7D" }}
      >
        Give this QR Code to the person paying youor you can share it
      </span>

      <div className="custom-div">
        <Button2 buttonName={"Share QR Code"} className={"btn-dark"} />
      </div>
    </div>
  );
};

export default QrReceive;
