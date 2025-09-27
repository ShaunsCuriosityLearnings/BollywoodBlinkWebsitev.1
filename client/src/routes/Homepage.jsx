import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
// import Stack from "../components/stack";
import Maincategories from "../components/maincategories";
import Featuredposts from "../components/featuredposts";
import Postlists from "../components/postlists";
import Ads from "../components/ads"; 
const Homepage = () => {
  const [cardSize, setCardSize] = useState({ width: 400, height: 600 });

  useEffect(() => {
    const updateSize = () => {
      if (window.innerWidth < 768) {
        setCardSize({ width: 250, height: 350 }); // mobile
      } else {
        setCardSize({ width: 400, height: 600 }); // tablet/desktop
      }
    };

    updateSize(); // run on mount
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  return (
    <div className="flex flex-col gap-4">
      {/* BREADCRUMB */}
      <div className="flex gap-3">
        <Link to="/"> Home </Link>
        <span>-</span>
        <span className="text-red-700"> Trending Articles</span>
      </div>
      

      {/* INTRODUCTION */}
      <Maincategories />

      {/* ✅ Google AdSense Below Maincategories */}
      <div className="my-6 flex justify-center">
        <Ads type="homepageVert" />
      </div>

      {/* FEATURED POSTS */}
      <Featuredposts />

      {/* ✅ 3 Horizontal Ads below FeaturedPosts */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 my-6 justify-center">
        <Ads type="homepageHori" />
        <Ads type="homepageHori" />
        <Ads type="homepageHori" />
      </div>

      {/* POST LIST */}
      <div>
        <h1 className="my-8 text-2xl text-gray-700">Recent Posts</h1>
        <Postlists />
      </div>
    </div>
  );
};

export default Homepage;
