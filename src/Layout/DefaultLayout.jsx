import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../Components/Navbar";
import ScrollButton from "../Components/Buttons/ScrollButton";
import WhatsAppButton from "../Components/Buttons/WhatsAppButton";
import Footer from "../Components/Footer/Footer";
import TopBar from "../Components/TopBar/TopBar";

const DefaultLayout = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <TopBar />
      <div className=" mb-10">
        <Navbar />
      </div>
      <div className="flex-grow mt-20 mb-4">
        <Outlet />
        <ScrollButton />
        <WhatsAppButton />
      </div>
      {/* <Footer /> */}
      <Footer />
    </div>
  );
};

export default DefaultLayout;
