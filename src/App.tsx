import HeroSection from "./components/HeroSection";
import Navbar from "./components/Navbar";
import FeatureSection from "./components/FeatureSection";
import Workflow from "./components/Workflow";
import Testimonials from "./components/Testimonitals";
import Footer from "./components/Footer";
function App() {
  return (
    <div>
      <Navbar />
      <div className="px-15 lg:px-20 xl:px-30">
        <HeroSection />
        <FeatureSection />
        <Workflow />
        <Testimonials />
        <Footer />
      </div>
    </div>
  );
}

export default App;
