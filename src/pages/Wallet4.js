import { DatePicker } from "antd";
import { BsSend } from "react-icons/bs";
import { Button2, Select } from "../Components";
import WalletTable4 from "../Components/wallet-table/WalletTable4";

const Wallet4 = () => {
  const options = ["Summary", "Account Activity"];
  return (
    <>
      <div className="border rounded-4 mt-4  ">
        <div className="d-flex justify-content-between p-3 align-items-center gap-5">
          <span className="fw-bold fs-5">Account Activity</span>

          <div className="d-flex gap-2 align-items-center ">
            <DatePicker
              className="rounded-4 d-flex .flex-row-reverse"
              placeholder="Date from"
            />

            <DatePicker
              className="rounded-4 d-flex .flex-row-reverse"
              placeholder="Date To"
            />
            <Select
              defaultValue="Type"
              className="rounded-5"
              selectStyle={{ width: "120px" }}
            />
            <Select
              defaultValue="Status"
              className="rounded-5"
              selectStyle={{ width: "120px" }}
            />

            <Button2
              icon={<BsSend className="fs-6" />}
              style={{ background: "#000", fontSize: "14px" }}
              divClassName={"gap-2"}
              buttonName={"Send Money"}
              className={" text-white "}
            />
          </div>
        </div>

        <hr className="opacity-25"></hr>
        <div className="p-4 pt-1">
          <WalletTable4 />
        </div>
      </div>
    </>
  );
};

export default Wallet4;
