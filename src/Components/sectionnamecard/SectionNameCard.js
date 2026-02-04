import { IoIosArrowForward } from "react-icons/io";

const SectionNameCard = ({ sectionName = "" }) => {
  return (
    <>
      <div
        className="card rounded-4 cursor-pointer  "
        style={{
          width: "170px",
          height: "105.33px",
          borderColor: "#47E696",
        }}
      >
        <div className="card-body">
          <div className="d-flex gap-4 align-items-center">
            <span className=" fs14px">{sectionName}</span>
            <IoIosArrowForward fontSize={"30px"} color="#47E696" />
          </div>
        </div>
      </div>
    </>
  );
};

export default SectionNameCard;
