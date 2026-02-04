import { CiCirclePlus } from "react-icons/ci";
import { TfiDownload } from "react-icons/tfi";
import { Button2, Select } from "../Components";
import WalletTable3 from "../Components/wallet-table/WalletTable3";
i;

const Wallet3 = () => {
  const options = ["Summary", "Account Activity"];
  return (
    <>
      <div className="border rounded-4 mt-4  ">
        <div className="d-flex justify-content-between p-3 align-items-center gap-5">
          <span className="fw-bold fs-5">Global Account</span>

          <div className="d-flex gap-3 align-items-center ">
            <Select
              defaultValue="Currency"
              className="rounded-5"
              selectStyle={{ width: "120px" }}
            />
            <Select
              defaultValue="Bank Location"
              className="rounded-5"
              selectStyle={{ width: "150px" }}
            />
            <Select
              defaultValue="Status"
              className="rounded-5"
              selectStyle={{ width: "100px" }}
            />

            <Button2
              className={" btn-outline-success"}
              divClassName={"gap-2"}
              icon={<TfiDownload className="fs-5" color="#1bbb6b" />}
              buttonName={"Export"}
            />
            <Button2
              icon={<CiCirclePlus className="fs-5" />}
              style={{ background: "#000", fontSize: "14px" }}
              divClassName={"gap-2"}
              buttonName={"Create Global Account"}
              className={" text-white "}
            />
          </div>
        </div>

        <hr className="opacity-25"></hr>
        <div className="p-4 pt-1">
          <WalletTable3 />
        </div>
      </div>
    </>
  );
};

export default Wallet3;
