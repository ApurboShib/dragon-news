import React from "react";
import swimingImg from "../../../assets/swimming.png";
import classImg from "../../../assets/class.png";
import playingImg from "../../../assets/playground.png";
const Qzone = () => {
  return (
    <div className="bg-base-200 p-3">
      <h3 className="font-bold mb-5">Qzone</h3>
      <div className="space-y-5">
        <img src={swimingImg} alt="Swimming" />
        <img src={classImg} alt="Class" />
        <img src={playingImg} alt="Playing" />
      </div>
    </div>
  );
};

export default Qzone;
