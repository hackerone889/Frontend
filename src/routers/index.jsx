import Otp from "@/pages/authentication/Otp";
import Signin from "@/pages/authentication/Signin";
import Signup from "@/pages/authentication/Signup";
import Companies from "@/pages/dashboard/Companies";
import MyCompany from "@/pages/dashboard/company/MyCompany";
import ProgramIndex from "@/pages/dashboard/company/program/ProgramIndex";
import Dashboard from "@/pages/dashboard/Dashboard";
import Index from "@/pages/dashboard/Index";
import ProfileMe from "@/pages/dashboard/ProfileMe";
import { createBrowserRouter } from "react-router-dom";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Signin />,
  },
  {
    path: "/register",
    element: <Signup />,
  },
  {
    path: "/otp",
    element: <Otp />,
  },
  {
    path: "/dashboard",
    element: <Index />,
    children: [
      {
        path: "",
        element: <Dashboard />,
      },
      {
        path: "companies",
        element: <Companies />,
      },
      {
        path: "my-company",
        element: <MyCompany />,
      },
      {
        path: "program",
        element: <ProgramIndex />,
      },
      {
        path: "profile",
        element: <ProfileMe />,
      },
    ],
  },
]);

export default router;
