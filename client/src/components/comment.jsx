import { toast } from "react-toastify";
import CustomImage from "./image";
import { format } from "timeago.js";
import { useAuth, useUser } from "@clerk/clerk-react";
import { useQueryClient, useMutation } from "@tanstack/react-query";
import axios from "axios";

const Comment = ({ comment }) => {
  const { user } = useUser();
  const { getToken } = useAuth();
  const role = user?.publicMetadata?.role;
  const queryClient = useQueryClient();

  const deleteMutation = useMutation({
    mutationFn: async () => {
      const token = await getToken();
      return axios.delete(`${import.meta.env.VITE_API_URL}/comments/${comment._id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["comments", comment.post]);
      toast.success("Comment deleted successfully");
    },
    onError: (error) => {
      toast.error(error.response?.data || "Failed to delete comment");
    },
  });

  return (
    <div className="p-4 bg-slate-200 rounded-xl mb-8">
      <div className="flex items-center gap-2">
        {comment.user?.img && (
          <CustomImage
            src={comment.user.img}
            className="w-15 h-10 rounded-full"
            w="40"
          />
        )}
        <span className="font-medium">{comment.user?.username}</span>
        <span className="text-sm text-red-500">
          {format(comment.createdAt)}
        </span>
        {user &&
          (comment.user?.username === user.username || role === "admin") && (
            <span
              className="text-xs text-red-300 hover:text-red-500 cursor-pointer"
              onClick={() => deleteMutation.mutate()}
            >
              Delete {deleteMutation.isPending && " (Deleting...)"}
            </span>
          )}
      </div>

      <div className="flex justify-between">
        <p>{comment.desc}</p>
      </div>
    </div>
  );
};

export default Comment;
