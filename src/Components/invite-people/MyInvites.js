import { Input, Modal } from "antd";
import EmptyScreen from "../empty-screen/EmptyScreen";
import { Button1 } from "../index";
import { useState } from "react";

const MyInvites = () => {
  const [openModal, setModalOpen] = useState(false);
  const [showMore, setShowMore] = useState(false);
  const emptyScreenButton = (
    <Button1
      buttonName={"Invite Contact"}
      className={"btn-dark"}
      onClick={() => setModalOpen(true)}
    />
  );
  return (
    <>
      {/* Modal For Invite Contact */}
      <Modal
        title={<span className="fs-5 fw-semibold">Send invite via email</span>}
        open={openModal}
        width={"650px"}
        centered
        okText={"Send Invite"}
        okButtonProps={{ className: "bg-black text-white rounded-pill" }}
        cancelButtonProps={{
          className: "rounded-pill",
          style: { color: "red", borderColor: "red" },
        }}
        onOk={() => setModalOpen(false)}
        onCancel={() => setModalOpen(false)}
      >
        <div className="d-flex flex-column gap-3 p-3">
          <div className="d-flex flex-column gap-2">
            <label className="fs12px">Invite more contact</label>
            <Input className="p-3" placeholder="Enter email" />
          </div>

          <div className="d-flex flex-column gap-2">
            <label className="fs12px">Name</label>
            <Input className="p-3" placeholder="Your Name" />
          </div>

          <div className="d-flex flex-column gap-3">
            <span className="fs-5 fw-bold">Invite preview</span>

            <div className="border rounded-3">
              <div className="border-bottom p-3">
                <span className="fw-bold fs-6">
                  Samran is inviting you to join Armdw
                </span>
              </div>
              <div className="d-flex flex-column gap-3 p-3">
                <span className="fs12px pe-3" style={{ color: "#7D7D7D" }}>
                  Thanks to Samran, you will get $100 AUD added to your balance
                  when you open an Armdw account and transfer more than $2000
                  AUD.
                </span>

                <span
                  className="fs12px opacity-50  pe-3"
                  style={{ color: "#7D7D7D" }}
                >
                  Why are businesses usin Armdw?
                </span>
              </div>
            </div>

            <span className="fs13px ">
              *The above estimations are calculated based on published rates for
              the Big Four banks and what is include in their PDS documents.You
              can find more information on how we calculated our savings{" "}
              <span
                style={{ textDecoration: "underline" }}
                className="cursor-pointer"
              >
                here
              </span>
            </span>

            {!showMore && (
              <Button1
                buttonName={"Show more"}
                className={"btn-outline-success px-3 p-1 align-self-center"}
                onClick={() => setShowMore(true)}
              />
            )}

            <div className="border rounded-3">
              {showMore && (
                <div className="p-3 fs12px">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis
                  at sapien sollicitudin, elementum odio non, aliquam ante.
                  Quisque vitae tellus semper, vulputate erat et, egestas felis.
                  Vestibulum auctor, lorem eget ullamcorper sollicitudin, augue
                  lectus interdum nisl, id placerat lectus mauris eu neque.
                  Curabitur sapien elit, hendrerit molestie vestibulum et,
                  fringilla ut augue. Aliquam bibendum tortor quis suscipit
                  tempor. Integer maximus lorem et mollis laoreet. Mauris
                  porttitor sagittis mi, sit amet vehicula libero. Donec neque
                  lacus, sagittis gravida porttitor ac, semper eu mi.
                  Suspendisse posuere velit id tincidunt tristique.
                </div>
              )}
            </div>

            {showMore && (
              <Button1
                buttonName={"Show Less"}
                className={"btn-outline-success p-1 px-3 align-self-center"}
                onClick={() => setShowMore(false)}
              />
            )}
          </div>
        </div>
      </Modal>

      <div className="border p-3 rounded-3">
        <EmptyScreen
          message={
            "A list of your successful and pending invites will be shown here"
          }
          heading={"Invite your first contact"}
          moreContent={emptyScreenButton}
          className={"gap-3"}
        />
      </div>
    </>
  );
};

export default MyInvites;
