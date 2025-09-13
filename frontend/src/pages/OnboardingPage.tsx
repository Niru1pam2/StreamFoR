/* eslint-disable @typescript-eslint/no-explicit-any */
import { useForm } from "react-hook-form";
import useAuthUser from "../hooks/useAuthUser";
import { zodResolver } from "@hookform/resolvers/zod";
import { type OnBoardingSchemaData, onBoardingSchema } from "../lib/validation";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { axiosInstance } from "../lib/axios";
import toast from "react-hot-toast";
import { Globe2Icon, Loader2Icon, ShuffleIcon } from "lucide-react";
import { LANGUAGES } from "../constants";

export default function OnboardingPage() {
  const { authUser } = useAuthUser();

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm<OnBoardingSchemaData>({
    resolver: zodResolver(onBoardingSchema),
    mode: "onChange",
    defaultValues: {
      fullName: authUser?.fullName || "",
      bio: authUser?.bio || "",
      nativeLanguage: authUser?.nativeLanguage || "",
      learningLanguage: authUser?.learningLanguage || "",
      location: authUser?.location || "",
      profilePic: authUser?.profilePic || undefined,
    },
  });

  const queryClient = useQueryClient();

  const { mutate, isPending, error } = useMutation({
    mutationFn: async (data: OnBoardingSchemaData) => {
      const response = await axiosInstance.post("/auth/onboarding", data);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["authUser"] });
      toast.success("Onboarding successful");
    },
    onError: () => {
      toast.error("Error Onboarding");
    },
  });

  const handleOnboarding = (data: OnBoardingSchemaData) => {
    mutate(data);
  };

  const handleRandomAvatar = () => {
    const idx = Math.floor(Math.random() * 100) + 1;
    const randomAvatar = `https://avatar.iran.liara.run/public/${idx}.png`;
    setValue("profilePic", randomAvatar, { shouldValidate: true });
  };

  const profilePic = watch("profilePic");
  return (
    <div className="min-h-screen bg-base-100 flex items-center justify-center p-4">
      <div className="card bg-base-200 w-full max-w-3xl shadow-xl">
        <div className="card-body p-6 sm:p-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-center mb-6">
            Complete your profile
          </h1>

          <form onSubmit={handleSubmit(handleOnboarding)}>
            {/* PRofile pic */}
            <div className="flex flex-col items-center justify-center space-y-5">
              <div className="size-32 rounded-full bg-base-200 overflow-hidden">
                {profilePic && (
                  <img
                    src={profilePic}
                    alt="Profile preview"
                    className="w-full h-full object-cover"
                  />
                )}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  className="btn btn-accent"
                  onClick={handleRandomAvatar}
                >
                  <ShuffleIcon className="size-2 mr-2" />
                  Generate Random Avatar
                </button>
              </div>
              {error && (
                <div className="alert alert-error mb-4">
                  <span>
                    {(error as any).response?.data?.message ||
                      "Something went wrong"}
                  </span>
                </div>
              )}
              <div className="flex flex-col w-full space-y-6">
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
                    <span className="label-text">Bio</span>
                  </label>
                  <textarea
                    {...register("bio")}
                    className="textarea textarea-bordered h-24 block w-full focus:outline-none"
                    placeholder="Tell others about yourself and your language learning goals "
                  />
                  {errors.bio && (
                    <p className="text-red-500 text-sm">{errors.bio.message}</p>
                  )}
                </div>

                <div className="flex">
                  <div className="form-control w-full space-y-1">
                    <label className="label">
                      <span className="label-text">Native Language</span>
                    </label>
                    <select {...register("nativeLanguage")} className="select ">
                      <option value="" disabled>
                        Select your native language
                      </option>
                      {LANGUAGES.map((lang) => (
                        <option value={lang} key={lang}>
                          {lang}
                        </option>
                      ))}
                    </select>
                    {errors.nativeLanguage && (
                      <p className="text-red-500 text-sm">
                        {errors.nativeLanguage.message}
                      </p>
                    )}
                  </div>

                  <div className="form-control w-full space-y-1">
                    <label className="label">
                      <span className="label-text">Learning Language</span>
                    </label>
                    <select
                      {...register("learningLanguage")}
                      className="select"
                    >
                      <option value="" disabled>
                        Select your learning language
                      </option>
                      {LANGUAGES.map((lang) => (
                        <option value={lang} key={lang}>
                          {lang}
                        </option>
                      ))}
                    </select>
                    {errors.learningLanguage && (
                      <p className="text-red-500 text-sm">
                        {errors.learningLanguage.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="form-control w-full space-y-1">
                  <label className="label">
                    <span className="label-text">Location</span>
                  </label>
                  <input
                    {...register("location")}
                    type="text"
                    placeholder="eg.India"
                    className="input input-bordered w-full focus:outline-none"
                  />
                  {errors.location && (
                    <p className="text-red-500 text-sm">
                      {errors.location.message}
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-center mt-4 w-full">
              <button
                className="btn btn-primary w-full"
                type="submit"
                disabled={isPending}
              >
                {isPending && <Loader2Icon className="animate-spin" />}
                <Globe2Icon />
                Complete onboarding
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
