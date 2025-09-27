import { Link } from "react-router-dom";
import { FaFacebook, FaTwitter, FaInstagram, FaYoutube } from "react-icons/fa";
import CustomImage from "./image";

const Footer = () => {
  return (
    <footer className="bg-black text-gray-300 py-10">
      <div className="container mx-auto px-6 md:px-12 lg:px-24 flex flex-col md:flex-row justify-between items-start gap-8">
        {/* Left Section - Logo & Description */}
        <div className="flex flex-col items-start gap-4 max-w-sm">
          <CustomImage
            src="/blinklogo.png"
            alt="Bollywood Blink Logo"
            className="w-40 h-40 object-contain bg-white "
          />
          <p className="text-sm leading-relaxed">
            Bollywood Blink brings you the latest updates, reviews, and stories
            from movies, TV shows, politics, lifestyle, and more.
          </p>
          <p>© 2025 Bollywood Blink. All rights reserved.</p>
        </div>

        {/* Middle Section - Links */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 text-sm">
          <div className="flex flex-col gap-2">
            <Link to="/posts?cat=tv">TV Shows</Link>
            <Link to="/posts?cat=politics">Politics</Link>
            <Link to="/posts?cat=bollywood">Bollywood</Link>
            <Link to="/posts?cat=reviews">Reviews</Link>
            <Link to="/posts?cat=movies">Movies</Link>
            <Link to="/posts?cat=releases">Releases</Link>
            <Link to="/posts?cat=lifestyle">Lifestyle</Link>
          </div>
          <div className="flex flex-col gap-2">
            <Link to="/privacypolicy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link to="/editorialimagepolicy" className="hover:text-white">
              Editorial & Image Policy
            </Link>
            <Link to="/termsconditions" className="hover:text-white">
              Terms & Conditions
            </Link>
            <Link to="/write" className="hover:text-white">
              Write
            </Link>{" "}
          </div>
        </div>

        {/* Right Section - Socials */}
        <div className="flex flex-col gap-4 items-start">
          <h4 className="font-semibold">Follow Us</h4>
          <div className="flex gap-4 text-xl">
            <FaFacebook className="cursor-pointer hover:text-white" />
            <FaInstagram className="cursor-pointer hover:text-white" />
            <FaYoutube className="cursor-pointer hover:text-white" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
