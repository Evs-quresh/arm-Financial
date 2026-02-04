import MainLayout from "../layout/MainLayout";
import { Navbar, ToggleButton, Button2, Select } from "../Components";
import QrPay from "../Components/qr-payment/QrPay";
import QrReceive from "../Components/qr-payment/QrReceive";
import { useState } from "react";
const QrPayment = () => {
  const [selectedComponent, setSelectedComponent] = useState(<QrPay />);

  const onToggle = (value) => {
    switch (value) {
      case "QR Pay":
        setSelectedComponent(<QrPay />);
        break;
      case "QR Receive":
        setSelectedComponent(<QrReceive />);
        break;
      default:
        setSelectedComponent(<QrPay />);
    }
  };
  return (
    <MainLayout expand={false}>
      <div>
        <Navbar
          NavName={"QR Payment"}
          alignMd="end"
          divClassName={"w-100"}
          align="start"
        >
          <Select
            defaultValue="Quick Actions"
            className="bg-black text-white rounded-5 change-down-icon-white"
            popupClassName="bg-white text-black"
            selectStyle={{ width: "150px" }}
          />
        </Navbar>

        <div className="container mt-5">
          <div className="d-flex justify-content-between align-items-center">
            <ToggleButton
              options={["QR Pay", "QR Receive"]}
              onChange={(value) => onToggle(value)}
            />
            <Button2 buttonName={"Request Payment"} className={"btn-dark"} />
          </div>

          <div className="border rounded-3 p-3 mt-3">
            <div
              className="border rounded-3  overflow-auto"
              style={{ height: "70vh" }}
            >
              {selectedComponent}
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default QrPayment;
