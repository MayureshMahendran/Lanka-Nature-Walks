import React, { useEffect } from "react";
import Privacy_Policy from "../Components/Privacy_Policy";

import "aos/dist/aos.css";
import Aos from "aos";

const Booking = () => {
  useEffect(() => {
    document.title = "Booking | Lanka Nature Walks";
  });

  useEffect(() => {
    Aos.init();
  });

  return (
    <section
      id="gallery"
      className="mb-2"
      data-aos="fade-up"
      data-aos-duration="500"
    >
      <div className="">
        <h1 className="w-full text-center text-gray-800 text-3xl font-bold leading-loose mb-1">
          Booking
          <hr className="mx-8" />
        </h1>
      </div>
      <div className="container flex flex-col items-start justify-center mx-auto">
        {/* <Privacy_Policy /> */}
        <iframe
          className=" w-full h-[120rem] mt-1"
          title="Lanka nature walks Booking Form"
          src="https://docs.google.com/forms/d/e/1FAIpQLSfVg3HEAHNXWtnuLh8yW0vbQwEbe2NJZ9jUODgcLZoB_EHDqg/viewform?embedded=true"
          width="800"
          height="1000"
          frameborder="0"
          marginheight="0"
          marginwidth="0"
        >
          Loading…
        </iframe>
      </div>
    </section>
  );
};

export default Booking;
