import { Suspense } from "react";
import Catagories from "../../Catagories/Catagories";

const LeftAsside = () => {
  return (
    <div>
      <Suspense
        fallback={<span className="loading loading-dots loading-xl"></span>}
      >
        <Catagories></Catagories>
      </Suspense>
    </div>
  );
};

export default LeftAsside;
