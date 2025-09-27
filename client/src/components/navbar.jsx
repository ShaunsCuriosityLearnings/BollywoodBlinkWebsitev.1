import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { SignedIn, SignedOut, useAuth, UserButton } from "@clerk/clerk-react";
import CustomImage from "./image";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const { getToken, isLoaded } = useAuth();

  useEffect(() => {
    if (!isLoaded) return;
    const fetchToken = async () => {
      try {
        const token = await getToken();
      } catch (error) {
        console.error("Error fetching token:", error);
      }
    };

    fetchToken();
  }, [isLoaded, getToken]); // ✅ only run when Clerk is ready

  return (
    <div className="w-full h-30 md:h-30 flex items-center justify-between px-110 relative">
      <div className="flex justify-center items-center w-full py-4">
        
        <Link
  to="/"
  className="flex flex-row items-center gap-3 font-bold"
>
<CustomImage
  src="Bollywoodblinklogo"
  alt="Bollywood Blink Logo"
  w={window.innerWidth < 768 ? 100 : 130}  // bigger on both mobile and desktop
  h={window.innerWidth < 768 ? 100 : 130}
/>

  <span className="text-xl md:text-3xl font-extrabold tracking-wide text-black">
    BOLLYWOOD BLINK
  </span>
</Link>


      </div>

      {/* MOBILE VIEW */}
      <div className="md:hidden z-50 relative">
        {/* Hamburger Button */}
        <button
          className="cursor-pointer text-4xl"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle menu"
        >
          {open ? "☰" : "☰"} {/* Always hamburger outside */}
        </button>
        
        <div
          className={`fixed inset-0 bg-black/50 transition-opacity duration-300 ${
            open ? "opacity-100 visible" : "opacity-0 invisible"
          }`}
          onClick={() => setOpen(false)} // close menu when clicking outside
        />

        <div
          className={`fixed top-0 right-0 w-2/3 h-screen bg-white flex flex-col items-center justify-center gap-6 font-medium text-lg shadow-lg transition-transform duration-300 ease-in-out ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {/* Close Button */}
          <button
            className="absolute top-6 right-6 text-3xl font-bold text-gray-700"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
          >
            ✖
          </button>

          <Link to="/posts?cat=tv">TV Shows</Link>
          <Link to="/posts?cat=politics">Politics</Link>
          <Link to="/posts?cat=bollywood">Bollywood</Link>
          <Link to="/posts?cat=reviews">Reviews</Link>
          <Link to="/posts?cat=movies">Movies</Link>
          <Link to="/posts?cat=releases">Releases</Link>
          <Link to="/posts?cat=lifestyle">Lifestyle</Link>
          <Link to="/login">
            <button className="py-2 px-6 rounded-3xl bg-gray-950 text-orange-50">
              Sign up
            </button>
          </Link>
        </div>
      </div>

      {/* DESKTOP VIEW */}

      {/* Clerk Auth */}
      <SignedOut>
        <Link to="/login">
          <button
            className="relative py-2.5 px-7 rounded-3xl 
                      bg-gradient-to-r from-orange-500 to-red-500 
                      text-white font-medium shadow-lg 
                      hover:from-red-500 hover:to-orange-500 
                      transition-all duration-300 ease-in-out 
                      transform hover:scale-105 active:scale-95 w-full h-30 md:h-10 "
          >
            Signup
          </button>
        </Link>
      </SignedOut>
      <SignedIn>
        <UserButton />
      </SignedIn>
    </div>
  );
};

export default Navbar;
