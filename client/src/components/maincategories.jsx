import { Link } from "react-router-dom";
import Search from "./search";

const Maincategories = () => {
  return (
    // <div className="hidden md:flex bg-gradient-to-tl from-rose-500 to-red-700 rounded-3xl xl:rounded-full p-4 shadow-lg items-center justify-center gap-8">
    //   <div className="flex-1 flex items-center justify-between flex-wrap">

    <div className="hidden md:flex bg-[radial-gradient(circle_at_center,_#ef4444,_#b91c1c)] rounded-3xl xl:rounded-full p-4 shadow-lg items-center justify-center gap-8">
      <div className="flex-1 flex items-center justify-between flex-wrap">
        <Link
          to="/posts?cat=trending"
          className="bg-red-500 text-white rounded-full px-4 py-2"
        >
          Trending
        </Link>
        <Link
          to="/posts?cat=tv"
          className="hover:bg-red-700 hover:text-white text-black rounded-full px-4 py-2"
        >
          TV Shows
        </Link>
        <Link
          to="/posts?cat=bollywood"
          className="hover:bg-red-700 hover:text-white text-black rounded-full px-4 py-2"
        >
          Bollywood
        </Link>
        <Link
          to="/posts?cat=movies"
          className="hover:bg-red-700 hover:text-white text-black rounded-full px-4 py-2"
        >
          Movies
        </Link>
        <Link
          to="/posts?cat=politics"
          className="hover:bg-red-700 hover:text-white text-black rounded-full px-4 py-2"
        >
          Politics
        </Link>
        <Link
          to="/posts?cat=releases"
          className="hover:bg-red-700 hover:text-white text-black rounded-full px-4 py-2"
        >
          Releases
        </Link>
        <Link
          to="/posts?cat=reviews"
          className="hover:bg-red-700 hover:text-white text-black rounded-full px-4 py-2"
        >
          Reviews
        </Link>
        <Link
          to="/posts?cat=lifestyle"
          className="hover:bg-red-700 hover:text-white text-black rounded-full px-4 py-2"
        >
          Lifestyle
        </Link>

        <span className="text-2xl font-extrabold">|</span>
        <Search />
      </div>
    </div>
  );
};

export default Maincategories;
