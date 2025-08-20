import ImageCarousel from "./components/ImageCarousel";
import DogList from "./components/DogList";

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      {/* simple header */}
      <header className="bg-blue-500 text-white p-4 text-center text-xl font-bold">
        Task Round Project
      </header>

      {/* our component */}
      
      <DogList />

      <main className="py-10">
        <ImageCarousel />
      </main>
    </div>
  );
}

export default App;
