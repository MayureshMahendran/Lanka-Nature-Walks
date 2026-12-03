import * as React from "react";

import Lightbox from "yet-another-react-lightbox";
import Fullscreen from "yet-another-react-lightbox/plugins/fullscreen";
import Inline from "yet-another-react-lightbox/plugins/inline";
import Slideshow from "yet-another-react-lightbox/plugins/slideshow";
import Thumbnails from "yet-another-react-lightbox/plugins/thumbnails";
import Zoom from "yet-another-react-lightbox/plugins/zoom";

import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/thumbnails.css";

// If using a local image for the first slide
import homestay from "../../assets/tracking_image_1.jpg"; // Adjust path as needed

const inline = {
  style: {
    width: "100%",
    maxWidth: "900px",
    aspectRatio: "3 / 2",
    margin: "0 auto",
    borderRadius: "1rem",
    overflow: "hidden",
  },
};

// Image slides
const slides = [
  {
    src: homestay,
    alt: "Villa Exterior",
  },
  {
    src: "/images/room-interior.jpg",
    alt: "Room Interior",
  },
  {
    src: "/images/local-cuisine.jpg",
    alt: "Sri Lankan Cuisine",
  },
  {
    src: "/images/tea-plantation.jpg",
    alt: "Tea Plantation View",
  },
  {
    src: "/images/friendly-host.jpg",
    alt: "Friendly Host",
  },
];

const LightBox = () => {
  return (
    <section className="bg-gray-50 mb-8">
      <div className="max-w-6xl mx-auto px-4">
        <div>
          {/* <h3 className="text-xl font-semibold mb-2">
            Full Feature Gallery (Zoom, Thumbnails, etc.)
          </h3> */}
          <Lightbox
            slides={slides}
            inline={inline}
            plugins={[Inline, Fullscreen, Slideshow, Thumbnails, Zoom]}
          />
        </div>
      </div>
    </section>
  );
};

export default LightBox;
