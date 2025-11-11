import { createBrowserRouter } from "react-router-dom";
import Home from "../Layout/Home/Home.jsx";
import HomePage from "../Pages/HomePage/HomePage.jsx";
import CatagoryPages from "../Pages/CatagoryPages/CatagoryPages.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    Component: Home,
    children: [
      { path: "/", Component: HomePage },
      {
        path: "/catagory/:id",
        Component: CatagoryPages,
        loader: () => fetch("/demo-data/news.json"),
      },
    ],
  },
  {
    path: "/auth",
    element: <h2>This is auth page</h2>,
  },
  {
    path: "/news",
    element: <h2>This is news page</h2>,
  },
  {
    path: "/news",
    element: <h2>This is news details page</h2>,
  },
  {
    path: "/*",
    element: <h2>This route not found 404</h2>,
  },
]);

export default router;
