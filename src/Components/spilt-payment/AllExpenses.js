import circleIcon from "../../assets/icons/Ellipse 81.png";
import { Checkbox, PendingTag, SuccessTag } from "../index";
import Table from "../table/Table";

const AllExpenses = () => {
  const allExpenseTableBody = [
    {
      expenseDetail: {
        name: "Winter Trip...",
        icon: circleIcon,
      },
      createdBy: "Samran",
      paidBy: "Samran",
      lastUpdate: "11/04/23",
      category: "Rent",
      tags: ["Tag1", "Tag2", "Tag3"],
      youPaid: "$1025",
      youLent: "$850",
      status: <SuccessTag tagName={"SUCCEED"} className={"rounded"} />,
    },
    {
      expenseDetail: {
        name: "Winter Trip...",
        icon: circleIcon,
      },
      createdBy: "Samran",
      paidBy: "Samran",
      lastUpdate: "11/04/23",
      category: "Rent",
      tags: ["Tag1", "Tag2", "Tag3"],
      youPaid: "$1025",
      youLent: "$850",
      status: <SuccessTag tagName={"SUCCEED"} className={"rounded"} />,
    },
    {
      expenseDetail: {
        name: "Winter Trip...",
        icon: circleIcon,
      },
      createdBy: "Samran",
      paidBy: "Samran",
      lastUpdate: "11/04/23",
      category: "Rent",
      tags: ["Tag1", "Tag2", "Tag3"],
      youPaid: "$1025",
      youLent: "$850",
      status: <PendingTag tagName={"PENDING"} className={"rounded"} />,
    },
    {
      expenseDetail: {
        name: "Winter Trip...",
        icon: circleIcon,
      },
      createdBy: "Samran",
      paidBy: "Samran",
      lastUpdate: "11/04/23",
      category: "Rent",
      tags: ["Tag1", "Tag2", "Tag3"],
      youPaid: "$1025",
      youLent: "$850",
      status: <PendingTag tagName={"PENDING"} className={"rounded"} />,
    },
  ];

  const allExpenseTableHeader = [
    <Checkbox />,
    "Expense Name",
    "Created by",
    "Paid by",
    "Last Update",
    "Category",
    "Tags",
    "You Paid",
    "You Lent",
    "Status",
  ];

  return (
    <>
      <div className="col-12">
        <div className="p-3 px-4 rounded-3 border mt-3">
          <Table
            tableBody={allExpenseTableBody}
            tableHeaders={allExpenseTableHeader}
            className={"w-100"}
            AllExpenseTable={true}
          />
        </div>
      </div>
    </>
  );
};

export default AllExpenses;
