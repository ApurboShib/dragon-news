import React from "react";
import Marquee from "react-fast-marquee";
const Leatestnews = () => {
  return (
    <div className="w-11/12 mx-auto flex items-center gap-5 bg-base-200 mt-10">
      <p className="text-base-100 bg-secondary px-3 py-2">Leatest</p>
      <Marquee className="flex text-accent gap-5" pauseOnHover={true} speed={60}>
        <p className="font-bold">
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Aliquid
          maxime suscipit dignissimos provident eveniet assumenda hic quos
          beatae nesciunt laborum!
        </p>
      </Marquee>
    </div>
  );
};

export default Leatestnews;
