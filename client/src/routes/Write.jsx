import { useUser, useAuth } from "@clerk/clerk-react";
import "react-quill/dist/quill.snow.css";
import ReactQuill from "react-quill";
import { useEffect, useState } from "react";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Upload from "../components/upload";

const Write = () => {
  const { isLoaded, isSignedIn } = useUser();
  const { getToken } = useAuth();

  const navigate = useNavigate();
  const [value, setValue] = useState("");

  const [cover, setCover] = useState("");
  const [img, setImg] = useState("");
  const [video, setVideo] = useState("");

  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (img) {
      setValue((prev) => prev + `<p><img src="${img.url}" /></p>`);
    }
  }, [img]);

  useEffect(() => {
    if (video) {
      setValue(
        (prev) =>
          prev +
          `<p><iframe class="ql-video" src="${video.url}" frameborder="0" allowfullscreen></iframe></p>`
      );
    }
  }, [video]);

  // Mutation to create a new post
  const mutation = useMutation({
    mutationFn: async (newPost) => {
      const token = await getToken();
      console.log("API URL:", import.meta.env.VITE_API_URL);

      return axios.post(
        `${import.meta.env.VITE_API_URL}/post/newpost`,
        newPost,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );
    },
    onSuccess: (res) => {
      toast.success("Post has been Uploaded");
      navigate(`/${res.data.slug}`);
 // ✅ Fixed route
    },
    onError: (err) => {
      console.error(" Backend error:", err.response?.data || err.message);
      alert(
        "Something went wrong while creating the post. Check console for details."
      );
    },
  });

  if (isLoaded && !isSignedIn) {
    return (
      <div className="flex flex-col font-medium">
        You don’t have the permissions to write.
      </div>
    );
  }

  //Handling Submitting the image and the form to the Database and also Refreshing Page.
  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);

    const data = {
      img: cover.url || "", // ✅ safer than filePath
      title: formData.get("title"),
      category: formData.get("category"),
      desc: formData.get("description"),
      content: value,
    };

    console.log("👉 Sending data:", data);
    mutation.mutate(data);
  };

  return (
    <div className="h-[calc(100vh-80px)] md:h-[calc(100vh-64px)] flex flex-col gap-6">
      <h1 className="text-cl font-light"> Create a new Post </h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-6 flex-1 mb-6">
        <Upload type="image" setProgress={setProgress} setData={setCover}>
          <button
            type="button"
            className="w-max p-6 shadow-md rounded-xl text-sm text-gray-400 bg-white items-center"
          >
            Add a cover Image
          </button>
        </Upload>

        <input
          className="text-4xl font-semibold bg-transparent outline-none"
          type="text"
          placeholder="My Awesome Title"
          name="title"
          required
        />

        <div className="flex items-center gap-4">
          <label className="text-medium"> Choose your Blog Category </label>
          <select
            name="category"
            className="p-2 rounded-xl bg-white shadow-md"
            required
          >
            <option value="">Select Category</option>
            <option value="tv">TV Shows</option>
            <option value="bollywood">Bollywood</option>
            <option value="movies">Movies</option>
            <option value="releases">Releases</option>
            <option value="politics">Politics</option>
            <option value="reviews">Reviews</option>
            <option value="lifestyle">Lifestyle</option>
          </select>
        </div>

        <textarea
          name="description"
          placeholder="A Short Description"
          required
        ></textarea>

        <div className="flex flex-1 ">
          <div className="flex flex-col gap-2 mr-3">
            <Upload type="image" setProgress={setProgress} setData={setImg}>
              📸
            </Upload>
            <Upload type="video" setProgress={setProgress} setData={setVideo}>
              ▶
            </Upload>
          </div>
          <ReactQuill
            theme="snow"
            className=" flex-1 p-2 rounded-xl bg-white shadow-md"
            value={value}
            onChange={setValue}
            readOnly={progress > 0 && progress < 100} // ✅ fixed condition
          />
        </div>
        <button
          type="submit"
          className="bg-red-700 text-white font-medium rounded-xl mt-2 p-4"
          disabled={mutation.isLoading || (progress > 0 && progress < 100)} // ✅ fixed condition
        >
          {mutation.isLoading ? "Sharing..." : "Share"}
        </button>
        {"progress:" + progress}
      </form>
    </div>
  );
};

export default Write;
