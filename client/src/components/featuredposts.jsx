// components/Featuredposts.jsx
import { Link } from "react-router-dom";
import CustomImage from "./image";
import { format } from "timeago.js";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";

const fetchPost = async () => {
  const res = await axios.get(
    `${import.meta.env.VITE_API_URL}/post/posts?featured=true&limit=5&sortquery=newest`
  );
  return res.data;
};

const Featuredposts = () => {
  const { isPending, error, data } = useQuery({
    queryKey: ["featuredPosts"],
    queryFn: fetchPost,
  });

  if (isPending) return "Loading...";
  if (error) return "Something went wrong! " + error.message;

  const post = data?.posts || [];

  if (post.length === 0) {
    return <p>No featured posts available.</p>;
  }

  return (
    <div className="mt-8 flex flex-col lg:flex-row gap-8">
      {/* -------- FEATURED POST 01 -------- */}
      {post[0] && (
        <div className="w-full lg:w-1/2 flex flex-col gap-4">
          {post[0]?.img && (
            <CustomImage
              src={post[0]?.img}
              className="w-full h-auto rounded-3xl object-cover"
            />
          )}
          <div className="flex items-center gap-4">
            <h1 className="font-semibold lg:text-lg">01.</h1>
            <Link className="text-red-700">{post[0]?.category}</Link>
            <span className="text-gray-500 text-sm">
              {post[0]?.createdAt && format(post[0]?.createdAt)}
            </span>
          </div>
          <Link
            to={`/${post[0]?.slug}`}
            className="text-xl lg:text-3xl font-semibold lg:font-bold"
          >
            {post[0]?.title}
          </Link>
        </div>
      )}

      {/* -------- FEATURED POST 02 -------- */}
      {post[1] && (
        <div className="w-full lg:w-1/2 flex flex-col gap-4">
          {post[1]?.img && (
            <CustomImage
              src={post[1]?.img}
              className="w-full h-auto rounded-3xl object-cover"
            />
          )}
          <div className="flex items-center gap-4">
            <h1 className="font-semibold lg:text-lg">02.</h1>
            <Link className="text-red-700">{post[1]?.category}</Link>
            <span className="text-gray-500 text-sm">
              {post[1]?.createdAt && format(post[1]?.createdAt)}
            </span>
          </div>
          <Link
            to={`/${post[1]?.slug}`}
            className="text-xl lg:text-3xl font-semibold lg:font-bold"
          >
            {post[1]?.title}
          </Link>
        </div>
      )}

      {/* -------- FEATURED POSTS 03, 04, 05 -------- */}
      <div className="w-full flex flex-col gap-6">
        {/* -------- POST 03 -------- */}
        {post[2] && (
          <div className="flex gap-4">
            <div className="w-1/3 aspect-video">
              {post[2]?.img && (
                <CustomImage
                  src={post[2]?.img}
                  className="rounded-3xl object-cover w-full h-full"
                  w="298"
                />
              )}
            </div>
            <div className="w-2/3">
              <div className="flex items-center gap-4 text-sm lg:text-base mb-2">
                <h1 className="font-semibold lg:text-lg">03.</h1>
                <Link className="text-red-700">{post[2]?.category}</Link>
                <span className="text-gray-500 text-sm">
                  {post[2]?.createdAt && format(post[2]?.createdAt)}
                </span>
              </div>
              <Link
                to={`/${post[2]?.slug}`}
                className="text-base sm:text-lg md:text-2xl lg:text-xl xl:text-2xl font-medium"
              >
                {post[2]?.title}
              </Link>
            </div>
          </div>
        )}

        {/* -------- POST 04 -------- */}
        {post[3] && (
          <div className="flex gap-4">
            <div className="w-1/3 aspect-video">
              {post[3]?.img && (
                <CustomImage
                  src={post[3]?.img}
                  className="rounded-3xl object-cover w-full h-full"
                  w="298"
                />
              )}
            </div>
            <div className="w-2/3">
              <div className="flex items-center gap-4 text-sm lg:text-base mb-2">
                <h1 className="font-semibold lg:text-lg">04.</h1>
                <Link className="text-red-700">{post[3]?.category}</Link>
                <span className="text-gray-500 text-sm">
                  {post[3]?.createdAt && format(post[3]?.createdAt)}
                </span>
              </div>
              <Link
                to={`/${post[3]?.slug}`}
                className="text-base sm:text-lg md:text-2xl lg:text-xl xl:text-2xl font-medium"
              >
                {post[3]?.title}
              </Link>
            </div>
          </div>
        )}

        {/* -------- POST 05 -------- */}
        {post[4] && (
          <div className="flex gap-4">
            <div className="w-1/3 aspect-video">
              {post[4]?.img && (
                <CustomImage
                  src={post[4]?.img}
                  className="rounded-3xl object-cover w-full h-full"
                  w="298"
                />
              )}
            </div>
            <div className="w-2/3">
              <div className="flex items-center gap-4 text-sm lg:text-base mb-2">
                <h1 className="font-semibold lg:text-lg">05.</h1>
                <Link className="text-red-700">{post[4]?.category}</Link>
                <span className="text-gray-500 text-sm">
                  {post[4]?.createdAt && format(post[4]?.createdAt)}
                </span>
              </div>
              <Link
                to={`/${post[4]?.slug}`}
                className="text-base sm:text-lg md:text-2xl lg:text-xl xl:text-2xl font-medium"
              >
                {post[4]?.title}
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Featuredposts;
