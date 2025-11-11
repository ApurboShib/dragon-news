import React from "react";
import { useParams } from "react-router-dom";

const CatagoryPages = () => {
  const { id } = useParams();
  //console.log(obj);
  return (
    <div>
      <h3>Catagory News - {id} </h3>
    </div>
  );
};

export default CatagoryPages;
