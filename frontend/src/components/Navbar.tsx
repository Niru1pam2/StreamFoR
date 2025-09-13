import { Link, useLocation } from "react-router";
import useAuthUser from "../hooks/useAuthUser";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { axiosInstance } from "../lib/axios";
import toast from "react-hot-toast";
import { BellIcon, LogOutIcon, ShipWheelIcon } from "lucide-react";
import ThemeSelector from "./ThemeSelector";

export default function Navbar() {
  const { authUser } = useAuthUser();

  const location = useLocation();
  const isChatPage = location.pathname.startsWith("/chat");
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: async () => {
      await axiosInstance.post("/auth/logout");
    },
    onSuccess: async () => {
      queryClient.invalidateQueries({
        queryKey: ["authUser"],
      });

      toast.success("Logged out successfully");
      await new Promise((resolve) => setTimeout(resolve, 1000));
      window.location.href = "/login";
    },
    onError: () => {
      toast.error("Failed to log out");
    },
  });

  return (
    <nav className="bg-base-200 border-b border-base-300 sticky top-0 z-50 h-16 flex items-center">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-end">
          {isChatPage && (
            <div className="pl-5 mr-auto">
              <Link to={"/"} className="flex items-center gap-2.5">
                <ShipWheelIcon className="size-9 text-primary" />
                <span className="text-3xl font-bold font-mono bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary tracking-wider">
                  StreamFoR
                </span>
              </Link>
            </div>
          )}

          <div className="flex items-center gap-3 sm:gap-4">
            <Link to={"/notifications"}>
              <button className="btn btn-ghost btn-circle">
                <BellIcon className="size-6 text-base-content opacity-70" />
              </button>
            </Link>
          </div>

          <ThemeSelector />

          <div className="avatar">
            <div className="w-9 rounded-full">
              <img
                src={authUser?.profilePic}
                alt="profile pic"
                rel="noreferrer"
              />
            </div>
          </div>

          <button
            className="btn btn-ghost btn-circle"
            onClick={() => mutation.mutate()}
            disabled={mutation.isPending}
          >
            <LogOutIcon className="size-6 text-base-content opacity-70" />
          </button>
        </div>
      </div>
    </nav>
  );
}
