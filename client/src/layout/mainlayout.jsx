import { Outlet } from "react-router-dom";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import Ads from "../components/ads";

const Mainlayout = () => {
  return (
    <div className="flex flex-col min-h-screen relative">
      {/* Main Content */}
      <div className="px-12 md:px-24 lg:px-36 lx:px-48 2xl:px-60 flex-grow relative z-10">
        <Navbar />
        <Outlet />
      </div>

      {/* Left Vertical Ad */}
      <div className="hidden lg:flex fixed left-0 top-20 bottom-20 w-24 z-0">
        <div className="h-full w-full flex items-center justify-center">
          <Ads type="inFeed"/>
        </div>
      </div>

      {/* Right Vertical Ad */}
      <div className="hidden lg:flex fixed right-0 top-20 bottom-20 w-24 z-0">
        <div className="h-full w-full flex items-center justify-center">
          <Ads type="inFeed"/>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Mainlayout;
