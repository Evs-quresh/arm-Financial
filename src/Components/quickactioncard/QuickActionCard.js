const QuickActionCard = ({ name = "", icon = "" }) => {
  return (
    <>
      <div className="card rounded-4 cursor-pointer quick-action-card">
        <div className="card-body">
          <div className="d-flex gap-3 align-items-center">
            <img src={icon} />
            <span className="fs14px">{name}</span>
          </div>
        </div>
      </div>
    </>
  );
};

export default QuickActionCard;
