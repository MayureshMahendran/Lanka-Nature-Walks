import React from "react";
import { BedDouble, Mountain, Handshake, Utensils } from "lucide-react";
import HomestayGallery from "../../Components/Gallery/HomestayGallery";
import Services from "../../Components/Home/Services";

const features = [
  {
    title: "Cozy & Comfortable Accommodation",
    description:
      "Well-appointed rooms designed for relaxation and convenience.",
    icon: <BedDouble className="w-6 h-6 text-primary" />,
  },
  {
    title: "Beautiful Surroundings",
    description:
      "Enjoy the tranquil settings and stunning natural beauty of Bandarwela.",
    icon: <Mountain className="w-6 h-6 text-primary" />,
  },
  {
    title: "Warm Hospitality",
    description:
      "Our friendly hosts ensure a welcoming atmosphere and attentive service.",
    icon: <Handshake className="w-6 h-6 text-primary" />,
  },
  {
    title: "Local Experiences",
    description:
      "Immerse yourself in the culture, explore nearby attractions, and enjoy traditional Sri Lankan cuisine.",
    icon: <Utensils className="w-6 h-6 text-primary" />,
  },
];

const Homestay = () => {
  return (
    <div className="min-h-screen  text-gray-800">
      <div className="max-w-5xl mx-auto px-6 md:py-16 py-8">
        {/* Header */}
        <header className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Moinisha Villa Homestay
          </h1>
          <p className="text-xl text-gray-600">
            Your Home Away from Home in Bandarwela
          </p>
        </header>

        {/* Welcome Section */}
        <section className="mb-8">
          <p className="md:text-lg  leading-relaxed text-justify">
            Welcome to <strong>Moinisha Villa</strong>, a charming and
            comfortable homestay nestled in the scenic town of Bandarwela.
            Perfect for foreign tourists seeking an authentic local experience,
            our villa offers a peaceful retreat with all the comforts of home.
          </p>
        </section>

        <HomestayGallery />

        {/* Why Stay With Us */}
        <section className="mb-16 mt-8">
          <h2 className="text-3xl font-semibold text-primary mb-6">
            Why Stay with Us?
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white shadow-lg rounded-2xl p-6 flex items-start space-x-4"
              >
                <div className="flex-shrink-0">{feature.icon}</div>
                <div>
                  <h3 className="text-xl font-semibold text-primary mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-700">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Facebook Section */}
        {/* <section className="mb-12 px-4">
          <div className="flex justify-center">
            <div className="w-full max-w-xl bg-white rounded-2xl shadow-xl overflow-hidden">
              <div className="p-6 md:p-8 text-center">
                <h2 className="text-3xl font-bold text-primary mb-2">
                  Connect with Us on Facebook
                </h2>
                <p className="text-gray-600 mb-6">
                  Stay updated with guest reviews, photos, and latest updates
                  from Moinisha Villa Homestay.
                </p>

                <div className="w-full">
                  <iframe
                    src="https://www.facebook.com/plugins/page.php?href=https%3A%2F%2Fwww.facebook.com%2FMonishavilla&tabs=timeline%2Creviews&width=500&height=600&small_header=false&adapt_container_width=true&hide_cover=false&show_facepile=true&appId"
                    width="100%"
                    height="600"
                    className="rounded-lg border-none w-full"
                    style={{ overflow: "hidden" }}
                    scrolling="no"
                    frameBorder="0"
                    allowFullScreen={true}
                    allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                  ></iframe>
                </div>
              </div>
            </div>
          </div>
        </section> */}

        {/* Closing Statement */}
        <section className="text-center">
          <p className="md:text-lg text-gray-700 mb-4">
            Whether you're here for sightseeing, relaxation, or adventure,
            <strong> Moinisha Villa Homestay </strong> provides a safe and
            homely environment for your stay.
          </p>
          <p className="md:text-xl font-medium text-primary md:mt-8">
            Experience the warmth of Sri Lankan hospitality with us!
          </p>

          <a
            href="https://www.facebook.com/Monishavilla"
            target="_blank"
            rel="noopener noreferrer"
            class="w-full h-auto py-8 flex items-center justify-center gap-4 flex-wrap"
          >
            <button class="group transition-all duration-500 hover:-translate-y-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="48"
                height="48"
                viewBox="0 0 93 92"
                fill="none"
              >
                <rect
                  x="1.13867"
                  width="91.5618"
                  height="91.5618"
                  rx="15"
                  fill="#337FFF"
                />
                <path
                  d="M57.4233 48.6403L58.7279 40.3588H50.6917V34.9759C50.6917 32.7114 51.8137 30.4987 55.4013 30.4987H59.1063V23.4465C56.9486 23.1028 54.7685 22.9168 52.5834 22.8901C45.9692 22.8901 41.651 26.8626 41.651 34.0442V40.3588H34.3193V48.6403H41.651V68.671H50.6917V48.6403H57.4233Z"
                  fill="white"
                />
              </svg>
            </button>
          </a>
        </section>
      </div>

      <Services />
    </div>
  );
};

export default Homestay;
