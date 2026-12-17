import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Our from "./components/Our";
import Selling from "./components/Selling";
import Customer from "./components/Customer";
import Best from "./components/Best";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="plant-app">
      <div className="plant-top">
        <Navbar />
        <Hero />
        <Our />
      </div>

      <Selling />
      <Customer />
      <Best />
      <Footer />
    </div>
  );
}