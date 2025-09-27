import { useAuth, useUser } from "@clerk/clerk-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const Postmenuactions = ({ post }) => {
  const { user } = useUser();
  const { getToken } = useAuth();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  // check if user has admin role
  const isAdmin = user?.publicMetadata?.role === "admin" || false;

  const featureMutation = useMutation({
    mutationFn: async () => {
      const token = await getToken();
      return axios.patch(
        `${import.meta.env.VITE_API_URL}/post/feature`,
        { postId: post._id },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["post", post.slug] });
    },
    onError: (error) => {
      toast.error(
        error.response?.data || error.message || "Failed to feature post"
      );
    },
  });

  const handleFeature = () => {
    if (confirm("Do you want to feature this Post?")) {
      featureMutation.mutate();
    }
  };

  // Mutation for deleting post
  const deleteMutation = useMutation({
    mutationFn: async () => {
      const token = await getToken();
      return axios.delete(`${import.meta.env.VITE_API_URL}/post/${post._id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
    },
    onSuccess: () => {
      toast.success("Post deleted successfully!");
      navigate("/"); // redirect after delete
    },
    onError: (error) => {
      toast.error(
        error.response?.data || error.message || "Failed to delete post"
      );
    },
  });

  const handleDelete = () => {
    if (confirm("Are you sure you want to delete this post?")) {
      deleteMutation.mutate();
    }
  };

  return (
    <div>
      <h1 className="mt-8 text-sm font-medium">Actions</h1>
      <div className="flex items-center gap-6 mb-5">
        {/* Like Post */}
        <div className="flex items-center gap-2 cursor-pointer hover:text-green-600">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="w-6 h-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M14 9V5a2 2 0 00-2-2h-1.5a.5.5 0 00-.5.5V12H6.5A1.5 1.5 0 005 13.5V20a1 1 0 001 1h7.172a2 2 0 001.414-.586l4.828-4.828a2 2 0 000-2.828L16 9h-2z"
            />
          </svg>
          <span>Like</span>
        </div>

        {/* Dislike Post */}
        <div className="flex items-center gap-2 cursor-pointer hover:text-red-600">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="w-6 h-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M10 15v4a2 2 0 002 2h1.5a.5.5 0 00.5-.5V12h4.5A1.5 1.5 0 0021 10.5V4a1 1 0 00-1-1h-7.172a2 2 0 00-1.414.586L6.586 8.414a2 2 0 000 2.828L10 15z"
            />
          </svg>
          <span>Dislike</span>
        </div>

        {/* Delete Post (only admin can see) */}
        {isAdmin && (
          <div
            onClick={handleDelete}
            className="flex items-center gap-2 cursor-pointer hover:text-red-700"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="w-6 h-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
            <span>Delete</span>
          </div>
        )}

        {/* Feature Button */}
        {isAdmin && (
          <div
            className="flex items-center gap-2 cursor-pointer hover:text-yellow-600"
            onClick={handleFeature}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 48 48"
              width="20px"
              height="20px"
            >
              <path
                d="M24 2L29.39 16.26L44 18.18L33 29.24L35.82 44L24 37L12.18 44L15 29.24L4 18.18L18.61 16.26L24 2"
                stroke="black"
                strokeWidth="2"
                fill={
                  featureMutation.isPending
                    ? post.isFeatured
                      ? "none"
                      : "black"
                    : post.isFeatured
                    ? "black"
                    : "none"
                }
              />
            </svg>
            <span>Feature</span>
            {featureMutation.isPending && (
              <span className="text-sm">In Progress</span>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Postmenuactions;
