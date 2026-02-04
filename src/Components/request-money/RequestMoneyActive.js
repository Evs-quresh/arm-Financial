import australiaFlag from "../../assets/Austrailia.png";
import linkIcon from "../../assets/icons/link-icon.png";
import EmptyScreen from "../empty-screen/EmptyScreen";
import emptyScreenIcon from "../../assets/images/EmptyScreen.png";

const RequestMoneyActive = () => {
  const requestMoneyDetails = [
    {
      icon: australiaFlag,
      name: "100 AUD",
      date: "Created 7 February",
    },
    {
      icon: australiaFlag,
      name: "My Family",
      date: "Created 7 February",
    },
    {
      icon: australiaFlag,
      name: "My Family",
      date: "Created 7 February",
    },
  ];
  return (
    <>
      <div className="border rounded-3 p-3 mt-3">
        <div
          className={`border rounded-3  ${
            requestMoneyDetails.length > 0 && "overflow-auto"
          }`}
        >
          {requestMoneyDetails.length <= 0 ? (
            <EmptyScreen
              icon={emptyScreenIcon}
              heading={"No Transactions"}
              message={"You're not waiting on any payments right now"}
            />
          ) : (
            <div className="d-flex flex-column  ">
              {requestMoneyDetails.map(({ icon, name, date }, key) => (
                <div
                  key={key}
                  className="d-flex justify-content-between align-items-center cursor-pointer hover-temp px-4 py-3"
                >
                  <div className="d-flex gap-2 align-items-center">
                    <img src={icon} alt="flag" width={34} height={34} />
                    <div className="d-flex flex-column ">
                      <span className="fs14px fw-semibold">{name}</span>
                      <span className="fs12px" style={{ color: "#7D7D7D" }}>
                        {date}
                      </span>
                    </div>
                  </div>

                  <div>
                    <img src={linkIcon} alt="link" width={20} height={20} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default RequestMoneyActive;
