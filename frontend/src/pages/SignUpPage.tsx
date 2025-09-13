/* eslint-disable @typescript-eslint/no-explicit-any */
import { Loader2Icon, VideoIcon } from "lucide-react";
import logo from "../assets/Video call-amico.png";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signUpSchema, type SignUpSchemaData } from "../lib/validation";
import { Link } from "react-router";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { axiosInstance } from "../lib/axios";
import toast from "react-hot-toast";

export default function SignUpPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignUpSchemaData>({
    resolver: zodResolver(signUpSchema),
    mode: "onChange",
    defaultValues: {
      password: "",
      email: "",
      fullName: "",
    },
  });

  const queryClient = useQueryClient();

  const { mutate, isPending, error } = useMutation({
    mutationFn: async (data: SignUpSchemaData) => {
      const response = await axiosInstance.post("/auth/signup", data);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["authUser"] });
      toast.success("Account created");
    },
    onError: () => {
      toast.error("Error Signing up");
    },
  });

  const handleSignup = (data: SignUpSchemaData) => {
    mutate(data);
  };

  return (
    <div
      className="h-screen flex items-center justify-center p-4 sm:p-6 md:p-8"
      data-theme="forest"
    >
      <div className="border border-primary/25 flex flex-col lg:flex-row w-full max-w-5xl mx-auto bg-base-100 rounded-xl shadow-lg overflow-hidden p-4">
        <div className="w-full flex flex-col p-4 sm:p-8 lg:w-1/2">
          <div className="mb-4 flex items-center justify-start gap-2">
            <VideoIcon className="size-9" />
            <span className="tracking-tight text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
              StreamFoR
            </span>
          </div>

          {error && (
            <div className="alert alert-error mb-4">
              <span>
                {(error as any).response?.data?.message ||
                  "Something went wrong"}
              </span>
            </div>
          )}

          {/* FORM */}
          <div className="w-full">
            <form onSubmit={handleSubmit(handleSignup)}>
              <div className="space-y-4">
                <div>
                  <h2 className="text-2xl font-semibold">Create an Account</h2>
                  <p>Join StreamFoR and start your language learning journey</p>
                </div>

                <div className="space-y-3">
                  <div className="form-control w-full space-y-1">
                    <label className="label">
                      <span className="label-text">Full Name</span>
                    </label>
                    <input
                      {...register("fullName")}
                      type="text"
                      placeholder="John Doe"
                      className="input input-bordered w-full focus:outline-none"
                    />
                    {errors.fullName && (
                      <p className="text-red-500 text-sm">
                        {errors.fullName.message}
                      </p>
                    )}
                  </div>

                  <div className="form-control w-full space-y-1">
                    <label className="label">
                      <span className="label-text">Email</span>
                    </label>
                    <input
                      {...register("email")}
                      type="email"
                      placeholder="john@gmail.com"
                      className="input input-bordered w-full focus:outline-none"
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
                      placeholder="*****"
                      className="input input-bordered w-full focus:outline-none"
                    />
                    {errors.password && (
                      <p className="text-red-500 text-sm">
                        {errors.password.message}
                      </p>
                    )}
                  </div>

                  <button
                    className="btn btn-primary w-full"
                    type="submit"
                    disabled={isPending}
                  >
                    {isPending && <Loader2Icon className="animate-spin" />}
                    Create Account
                  </button>

                  <div className="text-center mt-4">
                    <p className="text-sm">
                      Already have an account?{" "}
                      <Link
                        to={"/login"}
                        className="text-primary hover:underline"
                      >
                        Sign in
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
