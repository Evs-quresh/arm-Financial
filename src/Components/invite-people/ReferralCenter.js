import { Input } from "antd";
import scanIcon from "../../assets/images/Qrscan-Icon.png";
import copyIcon from "../../assets/icons/copy-07.png";
import { SuccessTag } from "../index";

const ReferralCenter = () => {
  const howItWorks = [
    {
      tagName: "Invite network",
      para: "Refer contacts via email or by using the referral link for your account.",
    },
    {
      tagName: "To be eligible",
      para: "Your contact must sign up via youer link and be approved for an Armdw account.if you are sharing the unique link directly then you must ensure your contact is aware of the referral terms.",
    },
    {
      tagName: "Reward Condition",
      para: "If your contact meets the eligibilty criteria and makes $2,000 AUD of payments within 60 days of signing up to Armdw, then you both will recieve an Armdw credit.",
    },
  ];
  return (
    <>
      <div className="d-flex justify-content-between align-items-center">
        <span className="fs-5 fw-semibold">
          Invite your network to earn rewards
        </span>

        <span className="fs12px" style={{ color: "#7D7D7D" }}>
          Total earned: <span style={{ color: "#1bbb6b" }}>100 AUD</span>
        </span>
      </div>

      <div className="col-lg-6 mt-3">
        <div className="border rounded-3">
          <div className="border-bottom p-3">
            <span className="fs14px fw-bold">
              Earn $100 AUD for each contact you refer
            </span>
          </div>

          <div className="d-flex flex-column gap-3 justify-content-center align-items-center p-3">
            <div>
              <img src={scanIcon} alt="scan" width={84} height={84} />
            </div>
            <span className="fw-semibold text-center">Scan QR Code</span>
            <span
              className="fs12px text-center px-3"
              style={{ color: "#7D7D7D" }}
            >
              Invite a contact Armdw and when they make $2000 AUD i=n transfers
              you'll both get $100 AUD. The AUD equivalent of all payments will
              apply towards the transaction threshold
            </span>
          </div>
        </div>
      </div>

      <div className="col-lg-6 mt-3 ">
        <div className="border rounded-3 h-100">
          <div className="border-bottom p-3">
            <span className="fs14px fw-bold">Invite your network</span>
          </div>

          <div className="d-flex flex-column gap-3  p-3">
            <div className="d-flex flex-column gap-2">
              <label className="fs12px">Invite via email</label>
              <Input className="p-3" placeholder="youremail@gmail.com" />
            </div>
            <div className="d-flex flex-column gap-2">
              <label className="fs12px">Share your invite link</label>
              <Input
                className="p-3"
                value={"https://armdw.com/pay/aksJPOSawkld"}
                suffix={
                  <img src={copyIcon} alt="copy" className="cursor-pointer" />
                }
              />
            </div>
          </div>
        </div>
      </div>

      <div className="col-12 mt-3 ">
        <div className="border rounded-3 h-100">
          <div className="border-bottom p-3">
            <span className="fs14px fw-bold">How it works</span>
          </div>

          <div className="d-flex flex-wrap flex-md-nowrap align-items-center justify-content-md-between justify-content-center gap-3 p-3">
            {howItWorks.map(({ tagName, para }, key) => (
              <>
                <div
                  className="d-flex flex-column gap-3 how-it-work-section  align-self-start align-items-center "
                  key={key}
                >
                  <SuccessTag
                    tagName={tagName}
                    className={
                      " fs-5 fw-semibold  px-5 text-center py-3 rounded-3"
                    }
                  />
                  <span
                    className="fs12px text-center "
                    style={{ color: "#7D7D7D", width: "82%" }}
                  >
                    {para}
                  </span>
                </div>
              </>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default ReferralCenter;
