import { Link, useParams } from "react-router-dom";
import CustomImage from "../components/image";
import Postmenuactions from "../components/postmenuactions";
import Search from "../components/search";
import Comments from "../components/comments";
import Ads from "../components/ads";
import axios from "axios";
import { useQuery } from "@tanstack/react-query";
import { format } from "timeago.js";
import DOMPurify from "dompurify";
import { Helmet } from "react-helmet";

const fetchPost = async (slug) => {
  const res = await axios.get(`${import.meta.env.VITE_API_URL}/post/${slug}`);
  return res.data;
};

const SinglePostPage = () => {
  const { slug } = useParams();

  const { isPending, error, data } = useQuery({
    queryKey: ["post", slug],
    queryFn: () => fetchPost(slug),
  });

  if (isPending) return "Loading...";
  if (error) return "Something went wrong! " + error.message;
  if (!data) return "Post not found";

  return (
    <>
      {/* ✅ Dynamic Meta Tags for SEO & Social Sharing */}
      <Helmet>
        <title>{data.title} | Bollywood Blink</title>
        <meta name="description" content={data.desc || ""} />
        <meta name="keywords" content={`${data.category}, bollywood, news`} />
        <meta property="og:title" content={data.title} />
        <meta property="og:description" content={data.desc || ""} />
        <meta property="og:image" content={data.img || ""} />
        <meta property="og:type" content="article" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={data.title} />
        <meta name="twitter:description" content={data.desc || ""} />
        <meta name="twitter:image" content={data.img || ""} />
      </Helmet>

      <div className="flex flex-col gap-8">
        <Ads type="content1" preview={true} />

        <div className="flex gap-8"> 
          <div className="lg:w-3/5 flex flex-col gap-8">
            <h1 className="text-xl md:text-2xl xl:text-4xl 2xl:text-6xl font-semibold">
              {data.title}
            </h1>
            <div className="flex items-center gap-2 text-gray-500 text-sm">
              <span>Author</span>
              <Link className="text-red-700 hover:underline">Team Bollywood Blink</Link>
              <span>On</span>
              <Link className="text-red-700 hover:underline">{data.category}</Link>
              <span>{format(data.createdAt)}</span>
            </div>
            <p className="xl:text-xl 2xl:text-2xl">{data.desc}</p>
          </div>
          {data.img && (
            <div className="hidden lg:block w-2/5">
              <CustomImage src={data.img} className="rounded-2xl" w="600" />
            </div>
          )}
        </div>

        {/* Content Area */}
        <div className="flex flex-col md:flex-row gap-8">
          <div className="lg:text-lg 2xl:text-2xl flex flex-col gap-6 text-justify">
            <div
              dangerouslySetInnerHTML={{
                __html: DOMPurify.sanitize(data.content),
              }}
            />
            <Ads type="multiplex1" preview={true} />
          </div>

          {/* Sidebar */}
          <div className="px-4 h-max sticky top-8">
            <Ads type="inFeed" preview={true} />
            <h1 className="mb-4 mt-4 text-sm font-medium">Author</h1>
            <div className="text-justify">
              <CustomImage src="userImg.jpeg" className="w-12 h-12 rounded-full object-cover" w="48" h="48" />
              <Link className="text-red-700 hover:underline">Team Bollywood Blink</Link>
              <p>
                We are a team of skilled writers from Team Bollywood Blink,
                specializing in creating engaging, impactful, and story-driven
                content that blends creativity with strategy across entertainment,
                branding, and digital platforms.
              </p>
              <div className="flex gap-4">
                <Link>
                  <CustomImage src="facebook.svg" w="20" />
                </Link>
                <Link>
                  <CustomImage src="instagram.svg" w="20" />
                </Link>
              </div>
            </div>

            <Postmenuactions post={data} />

            <div className="flex-1 flex items-center justify-between flex-wrap mt-4">
              <Link to="/posts?cat=trending" className="bg-red-500 text-white rounded-full px-4 py-2">Trending</Link>
              <Link to="/posts?cat=tv" className="hover:bg-red-700 hover:text-white text-black rounded-full px-5 py-2">TV Shows</Link>
              <Link to="/posts?cat=bollywood" className="hover:bg-red-700 hover:text-white text-black rounded-full px-5 py-2">Bollywood</Link>
              <Link to="/posts?cat=movies" className="hover:bg-red-700 hover:text-white text-black rounded-full px-5 py-2">Movies</Link>
              <Link to="/posts?cat=politics" className="hover:bg-red-700 hover:text-white text-black rounded-full px-5 py-2">Politics</Link>
              <Link to="/posts?cat=releases" className="hover:bg-red-700 hover:text-white text-black rounded-full px-5 py-2">Releases</Link>
              <Link to="/posts?cat=reviews" className="hover:bg-red-700 hover:text-white text-black rounded-full px-5 py-2">Reviews</Link>
              <Link to="/posts?cat=lifestyle" className="hover:bg-red-700 hover:text-white text-black rounded-full px-5 py-2">Lifestyle</Link>
              <Search />
            </div>
          </div>
        </div>

        <Comments postId={data._id} />
      </div>
    </>
  );
};

export default SinglePostPage;
