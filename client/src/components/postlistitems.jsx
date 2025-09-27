import { Link } from "react-router-dom"
import { format } from "timeago.js"
import CustomImage from "./image"


const Postlistitems = ({post}) => {



  return (
    <div className="flex flex-col xl:flex-row gap-8 items-start mb-8">
      {/* Left Image */}
      {post.img && <div className="md:hidden xl:block xl:w-1/3">
        <CustomImage
          src={post.img}
          className="rounded-2xl w-full h-full object-cover" w='735'
        />
      </div>}

      {/* Right Content */}
      <div className="flex flex-col gap-4 xl:w-2/3">
        <Link
          to = {`/${post.slug}`}
          className="text-2xl md:text-3xl xl:text-4xl font-semibold leading-snug hover:text-red-600 transition-colors"
        >{post.title}
        </Link>

        {/* Meta Info */}
        <div className="flex flex-wrap items-center gap-2 text-gray-500 text-sm">
          <span>Author</span>
          <Link className="text-red-700 hover:underline">Team Bollywood Blink</Link>
          <span>On</span>
          <Link className="text-red-700 hover:underline">{post.category}</Link>
          <span>{format(post.createdAt)}</span>
        </div>

        {/* Description */}
        <p className="text-gray-700 leading-relaxed">
          {post.desc}
        </p>

        {/* Read More */}
        <Link to={`/${post.slug}`} className="underline text-red-500 text-sm font-medium hover:text-red-700 transition-colors">
          Read More
        </Link>
      </div>
    </div>
  )
}

export default Postlistitems
