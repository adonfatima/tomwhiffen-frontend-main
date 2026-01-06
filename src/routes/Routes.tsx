import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import NotFound from "../pages/NotFound";
import InterviewPage from "@/pages/interview";
import MemoryMap from "@/pages/MemoryMap";
import StoryPreview from "@/pages/story-preview";
import EditStory from "@/pages/EditStory";
import Contributor from "@/pages/contributor";
import LoginCard3 from "../pages/LoginCard3";
import RegisterCard3 from "../pages/RegisterCard3";
import Forgetpassword3 from "../pages/Forgetpassword3";
import ResetPassword3 from "@/pages/Resetpassword3";
import Home from "@/pages/Home";
import DashboardLayout from "@/Layout/DashboardLayout";
import MemoryMapDetailes2 from "@/pages/MemoryMapDetailes2";
import SharedStoryPage from "@/pages/SharedStoryPage";
import MemoryMapDetailes2Shared from "@/pages/MemoryMapDetailes2Shared";
import InvitationProtectedRoute from "./InvitationProtectedRoute";
import ProtectedRoute from "./ProtectedRoute";
import AdminRoute from "./AdminRoutes";
import AdminDashboardLayout from "@/Layout/AdminDashboardLayout";
import AdminHome from "@/pages/Admin/AdminHome";
import FullStoryPreview from "@/pages/FullStoryPreview";
import ShearedFullStory from "@/pages/ShearedFullStory";

const routes = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/login",
        element: <LoginCard3 />,
      },
      {
        path: "/register",
        element: <RegisterCard3 />,
      },
      {
        path: "/forgotPassword",
        element: <Forgetpassword3 />,
      },
      {
        path: "/resetpassword",
        element: <ResetPassword3 />,
      },
      { path: "/share/:userId/:category", element: <SharedStoryPage /> },
      // { path: "/share/:userId", element: <FullStoryPreview /> },
      // <Route path="/shared-story" element={<SharedStory />} />
      {
        path: "/shared-story",
        element: <ShearedFullStory />,
      },
      {
        path: "/memory/shared/",
        // path: "/memory/shared/:category",

        element: (
          <InvitationProtectedRoute>
            <MemoryMapDetailes2Shared />
          </InvitationProtectedRoute>
        ),
      },
    ],
  },
  {
    path: "/dashboard",
    // element: <AdminRoute />, // This will check if the user is an admin
    element: (
      <ProtectedRoute>
        <DashboardLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        path: "",
        element: <InterviewPage />,
      },
      {
        path: "memory-map",
        element: <MemoryMap />,
      },
      {
        path: "memory-map-details/:category",
        element: <MemoryMapDetailes2 />,
      },
      {
        path: "story-preview/:category",
        element: <StoryPreview />,
      },
      // full story shear

      {
        path: "editstory/:category",
        element: <EditStory />,
      },
      {
        path: "contributor/:id",
        element: <Contributor />,
      },
      {
        path: "fullStory",
        element: <FullStoryPreview />,
      },
    ],
  },
  // admin route are here
  {
    path: "/admin",
    element: (
      <AdminRoute>
        <AdminDashboardLayout />
      </AdminRoute>
    ),
    children: [
      {
        path: "",
        element: <AdminHome />,
      },
      // {
      //   path: "users",
      //   element: <Users />,
      // },
    ],
  },
  {
    path: "*",
    element: <NotFound />,
  },
]);

export default routes;
