/* eslint-disable @typescript-eslint/no-explicit-any */
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { type LoginSchemaData, loginSchema } from "../lib/validation";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { axiosInstance } from "../lib/axios";
import toast from "react-hot-toast";
import { Loader2Icon, ShipWheelIcon } from "lucide-react";
import logo from "../assets/Video call-amico.png";
import { Link } from "react-router";

export default function LoginPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginSchemaData>({
    resolver: zodResolver(loginSchema),
    mode: "onChange",
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const queryClient = useQueryClient();

  const { mutate, isPending, error } = useMutation({
    mutationFn: async (data: LoginSchemaData) => {
      const res = await axiosInstance.post("/auth/login", data);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["authUser"] });
      toast.success("Login successful");
    },
    onError: () => toast.error("Error logging in"),
  });

  const onLogin = (data: LoginSchemaData) => {
    mutate(data);
  };

  return (
    <div
      className="h-screen flex items-center justify-center p-4 sm:p-6 md:p-8"
      data-theme="forest"
    >
      <div className="border border-primary/25 flex flex-col lg:flex-row w-full max-w-5xl mx-auto rounded-xl shadow-lg overflow-hidden bg-base-100">
        <div className="w-full lg:w-1/2 p-4 sm:p-8 flex flex-col">
          <div className="mb-4 flex items-center justify-start gap-2">
            <ShipWheelIcon className="size-9 text-primary" />
            <span className="font-bold tracking-tight text-3xl bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
              StreamFoR
            </span>
          </div>
          <div className="space-y-40">
            <form onSubmit={handleSubmit(onLogin)}>
              <div className="space-y-4">
                <div>
                  <h2 className="text-2xl font-semibold">
                    Login to your existing account
                  </h2>
                </div>
                {error && (
                  <div className="alert alert-error mb-4">
                    <span>
                      {(error as any).response?.data?.message ||
                        "Something went wrong"}
                    </span>
                  </div>
                )}

                <div className="flex flex-col space-y-5">
                  <div className="form-control w-full space-y-1">
                    <label className="label">
                      <span className="label-text">Email</span>
                    </label>
                    <input
                      {...register("email")}
                      type="email"
                      placeholder="john@gmail.com"
                      className="input input-bordered w-full focus:outline-0"
                    />
                    {errors.email && (
                      <p className="text-red-500 text-sm">
                        {errors.email.message}
                      </p>
                    )}
                  </div>

                  <div className="form-control w-full space-y-1">
                    <label className="label">
                      <span className="label-text">Password</span>
                    </label>
                    <input
                      {...register("password")}
                      type="password"
                      placeholder="******"
                      className="input input-bordered w-full focus:outline-none"
                    />
                    {errors.password && (
                      <p className="text-red-500 text-sm">
                        {errors.password.message}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col space-y-4 items-center">
                    <button
                      type="submit"
                      className=" btn btn-primary w-full"
                      disabled={isPending}
                    >
                      {isPending && <Loader2Icon className="animate-spin" />}
                      Login
                    </button>

                    <p className="text-sm">
                      Don't have an account?{" "}
                      <Link
                        to={"/signup"}
                        className="text-primary hover:underline"
                      >
                        Create one
                      </Link>
                    </p>
                  </div>
                </div>
              </div>
            </form>
          </div>
        </div>
        <div className="hidden lg:w-1/2 lg:flex w-full bg-primary/10 items-center justify-center">
          <img src={logo} alt="Placeholder image" />
        </div>
      </div>
    </div>
  );
}
