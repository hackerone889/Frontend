import React, { useEffect } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { useDispatch, useSelector } from "react-redux";
import { Outlet, useNavigate } from "react-router-dom";
import { profileMeService } from "@/services/API/user";
import { login } from "@/features/user/userSlice";
import { toast } from "sonner";

export default function Index() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.user.data);

  const profileMe = async () => {
    try {
      const token = localStorage.getItem("authToken");
      if (!token) {
        navigate("/login");
        return;
      }

      const response = await profileMeService({ data: {} });

      if (response && response.status === 200 && response.data?.data) {
        dispatch(login(response.data.data));
      } else {
        toast.error("Failed to load profile");
      }
    } catch (error) {
      if (error?.response?.status === 401) {
        localStorage.removeItem("authToken");
        navigate("/login");
      }
    }
  };

  useEffect(() => {
    profileMe();
  }, []);

  useEffect(() => {}, [user]);

  return (
    <DashboardLayout>
      <Outlet />
    </DashboardLayout>
  );
}
