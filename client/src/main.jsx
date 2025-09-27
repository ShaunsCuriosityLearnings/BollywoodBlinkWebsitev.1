import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Homepage from "./routes/Homepage.jsx";
import Postlistpage from "./routes/Postlistpage.jsx";
import Loginpage from "./routes/Loginpage.jsx";
import Write from "./routes/Write.jsx";
import Registerpage from "./routes/Registerpage.jsx";
import Privacypolicy from"./routes/Privacypolicy.jsx"
import Mainlayout from "./layout/mainlayout.jsx";
import { ClerkProvider } from "@clerk/clerk-react";
import SinglePostPage from "./routes/Singlepostpage.jsx";
import { ToastContainer } from "react-toastify";
import {
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";
import EditorialPolicy from "./routes/editorialpolicy.jsx";
import TermsOfService from "./routes/TCpolicy.jsx";

const queryClient = new QueryClient();

const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

if (!PUBLISHABLE_KEY) {
  throw new Error("Missing Publishable Key");
}

const router = createBrowserRouter([
  {
    element: <Mainlayout />,
    children: [
      {
        path: "/",
        element: <Homepage />,
      },
      {
        path: "/posts",
        element: <Postlistpage />,
      },
      {
        path: "/listing",
        element: <Postlistpage />,
      },
      {
        path: "/test",
        element: <SinglePostPage />,
      },
      {
        path: "/:slug",
        element: <SinglePostPage />,
      },
      {
        path: "/write",
        element: <Write />,
      },
      {
        path: "/login",
        element: <Loginpage />,
      },
      {
        path: "/register",
        element: <Registerpage />,
      },
      {
        path: "/privacypolicy",
        element: <Privacypolicy/>,
      },
      {
        path: "/editorialimagepolicy",
        element: <EditorialPolicy/>, 
      },
      {
        path: "/terms&conditions",
        element: <TermsOfService/>, 
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ClerkProvider publishableKey={PUBLISHABLE_KEY}>
      <QueryClientProvider client={queryClient}>
        <RouterProvider router={router} />
        <ToastContainer position="bottom-right" />
      </QueryClientProvider>
    </ClerkProvider>
  </StrictMode>
);
