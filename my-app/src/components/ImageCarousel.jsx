import { useState } from "react";

// just keeping few demo images
const images = [
  "https://images.pexels.com/photos/459203/pexels-photo-459203.jpeg",
  "https://images.pexels.com/photos/45853/grey-crowned-crane-bird-crane-animal-45853.jpeg",
  "https://images.pexels.com/photos/1654760/pexels-photo-1654760.jpeg",
  "https://images.pexels.com/photos/60597/dahlia-red-blossom-bloom-60597.jpeg",
];

function ImageCarousel() {
  // for storing which image is showing
  const [currentIndex, setCurrentIndex] = useState(0);

  // go to next img
  const nextSlide = () => {
    if (currentIndex === images.length - 1) {
      setCurrentIndex(0); // if last then go back to first
    } else {
      setCurrentIndex(currentIndex + 1); // else next
    }
  };

  // go to prev img
  const prevSlide = () => {
    if (currentIndex === 0) {
      setCurrentIndex(images.length - 1); // if first then go last
    } else {
      setCurrentIndex(currentIndex - 1); // else back one
    }
  };

  // when click on small image
  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  return (
    <div className="mx-auto p-4" style={{ maxWidth: "600px" }}>
      <div className="relative">
        {/* main image */}
        <img
          src={images[currentIndex]}
          alt="carousel"
          className="w-full h-64 rounded shadow-md object-cover"
        />

        {/* buttons */}
        <button
          onClick={prevSlide}
          className="absolute left-2 top-1/2 -translate-y-1/2 bg-gray-700 text-white px-2 py-1 rounded"
        >
          Prev
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-2 top-1/2 -translate-y-1/2 bg-gray-700 text-white px-2 py-1 rounded"
        >
          Next
        </button>
      </div>

      {/* small thumbnails */}
      <div className="flex justify-center gap-2 mt-3">
        {images.map((img, index) => (
          <img
            key={index}
            src={img}
            onClick={() => goToSlide(index)}
            className={`w-16 h-12 rounded cursor-pointer border ${
              index === currentIndex ? "border-blue-600" : "border-gray-300"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

export default ImageCarousel;
