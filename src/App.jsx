import "./App.css";
import Inicio from "./Components/Inicio";
import Footer from "./Components/Footer";
import Forms from "./Components/Forms";
import Header from "./Components/Header";

function App() {
  return (
    <>
      <div className="">
        <Header></Header>
        <main className="bg-gray-900">
          <div className="w-full flex flex-col md:container mx-auto md:grid grid-cols-2">
            <Inicio></Inicio>
            <Forms></Forms>
          </div>
        </main>
        <Footer></Footer>
      </div>
    </>
  );
}

export default App;
