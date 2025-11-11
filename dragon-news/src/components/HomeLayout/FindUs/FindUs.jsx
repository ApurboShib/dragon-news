import React from "react";
import { FaFacebook } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";

const FindUs = () => {
  return (
    <div>
      <h3 className="my-5">Find Us On</h3>
      <div>
        <div className="grid grid-cols-1 join join-vertical w-full">
          <button className="btn bg-base-100 justify-start join-item">
            <FaFacebook /> Facebook
          </button>
          <button className="btn bg-base-100 justify-start join-item">
            <FaTwitter /> Twitter
          </button>
          <button className="btn bg-base-100 justify-start join-item">
            <FaLinkedin /> LinkedIn
          </button>
        </div>
      </div>
    </div>
  );
};

export default FindUs;
