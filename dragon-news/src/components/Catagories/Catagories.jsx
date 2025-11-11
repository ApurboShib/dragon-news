import { use } from "react";
import { NavLink } from "react-router-dom";
const catagoryPromise = fetch("/demo-data/categories.json").then((res) =>
  res.json()
);

const Catagories = () => {
  const catagories = use(catagoryPromise);

  return (
    <div className="grid grid-cols-1 mt-5 gap-3">
      <h2>All Catagories</h2>
      {catagories.map((catagories) => (
        <NavLink
          key={catagories.id}
          className={
            "btn bg-base-100 border-0 hover:bg-base-200 font-semibold text-accent"
          }
          to={`/catagory/${catagories.id}`}
        >
          {catagories.name}
        </NavLink>
      ))}
    </div>
  );
};

export default Catagories;
