import React from "react";

import { Outlet } from "react-router-dom";
import Header from "../../components/Header/Header.jsx";
import Leatestnews from "../../components/LeatestNews/Leatestnews.jsx";
import NavBar from "../../components/NavBar/NavBar.jsx";
import LeftAsside from "../../components/HomeLayout/LeftAsside/LeftAsside.jsx";
import RightAsside from "../../components/HomeLayout/RightAsside/RightAsside.jsx";

const Home = () => {
  return (
    <div>
      {/* this is my header parts of this project which code is written by Header components */}
      <header>
        <Header></Header>
      </header>
      <section>
        <Leatestnews></Leatestnews>
      </section>
      <nav className="w-11/12 mx-auto my-3">
        <NavBar></NavBar>
      </nav>
      <main className="w-11/12 mx-auto my-3  grid grid-cols-12 gap-5">
        <aside className="col-span-3">
          <LeftAsside></LeftAsside>
        </aside>

        <section className="main col-span-6">
          <Outlet></Outlet>
        </section>
        <aside className="col-span-3">
          <RightAsside></RightAsside>
        </aside>
      </main>
    </div>
  );
};

export default Home;
