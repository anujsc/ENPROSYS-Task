import { useEffect, useState } from "react";

function DogList() {
  const [dogs, setDogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://dog.ceo/api/breeds/image/random/10")
      .then((res) => res.json())
      .then((data) => {
        setDogs(data.message);
        setLoading(false);
      })
      .catch((err) => {
        console.log("error fetching dogs", err);
        setLoading(false);
      });
  }, []);

  console.log(dogs)

  if (loading) {
    return <p className="text-center mt-10 text-gray-600">Loading dogs...</p>;
  }

  // function to get breed name from URL
  const getBreed = (url) => {
    const parts = url.split("/");
    const breedPart = parts[4]; // e.g., "hound-afghan"
    return breedPart.replace("-", " "); 
  };

  return (
    <div className="max-w-3xl mx-auto p-5">
      <h2 className="text-2xl font-bold text-center mb-5">
        refresh and get list of random dogs breed and their imgs
      </h2>
      

      <ul className="space-y-4">
        {dogs.map((dog, index) => (
          <li
            key={index}
            className="p-4 bg-white rounded-md shadow hover:shadow-md transition"
          >
            <img
              src={dog}
              alt="dog"
              className="w-full h-60 object-cover rounded-md mb-2"
            />
            <p className="font-semibold">Breed: {getBreed(dog)}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default DogList;
