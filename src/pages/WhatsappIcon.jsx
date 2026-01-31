import React from "react";

const WhatsappIcon = () => {
  return (
    <>
      <div className="whatsapp_float" style={{overflow:"hidden"}}>
        <a href="https://wa.me/+1 919-475-5172" target="_blank">
          <img
            src="assets/images/WhatsappLogo.png"
            width="50px"
            className="whatsapp_float_btn"
          />
        </a>
      </div>
    </>
  );
};

export default WhatsappIcon;
