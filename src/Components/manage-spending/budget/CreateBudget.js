import ManageMySpending from "../ManageMySpending";
import { Button1, Checkbox, Radio, Select } from "../../index";
import { Input, Switch } from "antd";
import { VerticalBar } from "../../vertical-bar/VerticalBar";

const CreateBudget = () => {
  return (
    <>
      <ManageMySpending navName={"Manage My Spending"}>
        <div className="row mt-3 rounded-3 border p-3 justify-content-between">
          <div className="d-flex justify-content-between align-items-center">
            <span className="fs-5 fw-semibold">Create New Transaction</span>
            <div className="d-flex gap-2 align-items-center">
              <span className="fs14px" style={{ color: "#7D7D7D" }}>
                Advanced view
              </span>
              <Switch />
            </div>
          </div>

          <div className="col-lg-5 mt-3">
            <div className="d-flex flex-column gap-3">
              <div className="d-flex flex-column gap-2">
                <span className="fs12px">Category</span>
                <Select defaultValue="Choose Category" className="p-3" />
              </div>

              <div className="d-flex flex-column gap-2">
                <label className="fs12px">Customer/Bill Reference Number</label>
                <div className="d-flex gap-2 align-items-center">
                  <div className="d-flex gap-2 align-items-center pe-2">
                    <Radio
                      height={"22px"}
                      width={"22px"}
                      accentColor={"green"}
                      name={"refrencen-number"}
                      value="everymonth"
                    />
                    <label className="fs14px">Every month</label>
                  </div>
                  <div className="d-flex gap-2 align-items-center pe-2">
                    <Radio
                      height={"20px"}
                      width={"20px"}
                      accentColor={"green"}
                      name={"refrencen-number"}
                      value="everyfewmonth"
                    />
                    <label className="fs14px">Every few month</label>
                  </div>
                  <div className="d-flex gap-2 align-items-center pe-2">
                    <Radio
                      height={"22px"}
                      width={"22px"}
                      accentColor={"green"}
                      name={"refrencen-number"}
                      value="once"
                    />
                    <label className="fs14px">Once</label>
                  </div>
                </div>
                <Checkbox className={"fs12px"}>
                  Start each new month with the previous month's leftover amount
                </Checkbox>
              </div>

              <div className="d-flex gap-3 align-items-center">
                <div className="d-flex flex-column gap-2 w-100">
                  <label className="fs12px">Amount</label>
                  <Input className="p-3" placeholder="Input amount" />
                </div>
                <div className="d-flex flex-column gap-2 w-auto">
                  <label className="fs12px">Currency</label>
                  <Select defaultValue="AUD" className="p-3" />
                </div>
              </div>

              <span className="fs12px fw-medium " style={{ color: "#7D7D7D" }}>
                We'll set a budget of $180 each month for{" "}
                <span className="text-black">Gas & Fuel</span> that starts over
                at the beginning of every month.
              </span>
            </div>
          </div>

          <div className="col-lg-6 mt-3">
            <div className="d-flex flex-column gap-3">
              <span className="fs-5 fw-semibold">Gas & Fuel Spending</span>

              <div className="p-3 border rounded-3 d-flex align-items-center justify-content-center">
                <VerticalBar
                  label={["JAN", "FEB", "MAR", "APR"]}
                  legendSize={12}
                  barChartData={[
                    {
                      label: "You",
                      data: ["JAN", "FEB", "MAR", "APR"].map(() =>
                        Math.floor(Math.random() * 1000000)
                      ),
                      backgroundColor: "#1BBB6B",
                      borderRadius: 4,
                      borderSkipped: false,
                    },
                    {
                      label: "US Average",
                      data: ["JAN", "FEB", "MAR", "APR"].map(() =>
                        Math.floor(Math.random() * 1000000)
                      ),
                      backgroundColor: "#F7A64F",
                      borderRadius: 4,
                      borderSkipped: false,
                    },
                  ]}
                />
              </div>

              <span className="fs12px fw-medium" style={{ color: "#7D7D7D" }}>
                Historically you've spent about{" "}
                <span className="text-black">$180/mo</span> on{" "}
                <span className="text-black">Gas & Fuel</span>{" "}
              </span>
            </div>
          </div>

          <div className="d-flex gap-2 justify-content-md-end align-items-center justify-content-center mt-4">
            <Button1 buttonName={"Cancel"} className={"btn-outline-danger"} />
            <Button1 buttonName={"Save"} className={"btn-dark"} />
          </div>
        </div>
      </ManageMySpending>
    </>
  );
};

export default CreateBudget;
