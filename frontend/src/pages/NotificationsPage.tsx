import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { axiosInstance } from "../lib/axios";
import toast from "react-hot-toast";
import {
  BellIcon,
  ClockIcon,
  MessageSquareIcon,
  UserCheckIcon,
} from "lucide-react";
import NoNotificationsFound from "../components/NoNotificationsFound";

interface IncomingRequest {
  _id: string;
  id?: string;
  sender: {
    _id: string;
    fullName: string;
    profilePic: string;
    nativeLanguage: string;
    learningLanguage: string;
  };
}

interface Notification {
  _id: string;
  recipient: {
    fullName: string;
    profilePic: string;
  };
}

export default function NotificationsPage() {
  const queryClient = useQueryClient();

  const { data: friendRequests, isLoading } = useQuery({
    queryKey: ["friendReqs"],
    queryFn: async () => {
      const response = await axiosInstance.get("/users/friend-requests");
      return response.data;
    },
  });

  const mutation = useMutation({
    mutationFn: async (requestId: string) => {
      await axiosInstance.put(`/users/friend-request/${requestId}/accept`);
      queryClient.invalidateQueries({ queryKey: ["friendReqs"] });
      queryClient.invalidateQueries({ queryKey: ["friends"] });
    },
    onSuccess: () => {
      toast.success("Friend request accepted");
    },
    onError: () => {
      toast.error("Error accepting friend request");
    },
  });

  const incomingRequest = friendRequests?.incomingRequests || [];
  const acceptedRequest = friendRequests?.acceptedRequests || [];

  console.log(incomingRequest);

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="container mx-auto max-w-4xl space-y-8">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight mb-6">
          Notifications
        </h1>

        {isLoading ? (
          <div className="flex justify-center">
            <span className="loading loading-spinner loading-lg" />
          </div>
        ) : (
          <>
            {incomingRequest.length > 0 && (
              <section className="space-y-4">
                <h2 className="text-xl font-bold tracking-tight flex items-center gap-2">
                  <UserCheckIcon className="h-5 w-5 text-primary" />
                  Friend Requests
                  <span className="badge badge-primary ml-2">
                    {incomingRequest.length}
                  </span>
                </h2>

                <div className="space-y-3">
                  {incomingRequest.map((request: IncomingRequest) => (
                    <div
                      key={request.id}
                      className="card bg-base-200 shadow-sm hover:shadow-md transition-shadow"
                    >
                      <div className="card-body p-4">
                        <div className="flex items-center  gap-4">
                          <div className="avatar w-14 h-14 rounded-full bg-base-300">
                            <img
                              src={request.sender.profilePic}
                              alt={request.sender.fullName}
                            />
                          </div>

                          <div>
                            <h3 className="font-semibold">
                              {request.sender.fullName}
                            </h3>
                            <div className="flex flex-wrap gap-1.5 mt-1">
                              <span className="badge badge-secondary badge-sm">
                                Native: {request.sender.nativeLanguage}
                              </span>
                              <span className="badge badge-outline badge-sm">
                                Learning: {request.sender.learningLanguage}
                              </span>
                            </div>
                          </div>

                          <button
                            className="btn btn-primary btn-sm ml-auto"
                            onClick={() => mutation.mutate(request._id)}
                            disabled={mutation.isPending}
                          >
                            Accept
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {acceptedRequest.length > 0 && (
              <section className="space-y-4">
                <h2 className="text-xl font-semibold flex items-center gap-2">
                  <BellIcon className="size-5 text-success" />
                  New Connections
                </h2>

                <div className="space-y-3">
                  {acceptedRequest.map((notification: Notification) => (
                    <div
                      key={notification._id}
                      className="card bg-base-200 shadow-sm"
                    >
                      <div className="card-body p-4">
                        <div className="flex items-center gap-3">
                          <div className="avatar mt-1 size-10 rounded-full">
                            <img
                              src={notification.recipient.profilePic}
                              alt={notification.recipient.fullName}
                            />
                          </div>

                          <div className="flex-1">
                            <h3 className="font-semibold">
                              {notification.recipient.fullName}
                            </h3>
                            <p className="text-sm my-1">
                              {notification.recipient.fullName} accepted your
                              friend request
                            </p>

                            <p className="text-xs flex items-center opacity-70">
                              <ClockIcon className="size-3 mr-1" />
                              Recently
                            </p>
                          </div>
                          <div className="badge badge-success">
                            <MessageSquareIcon className="size-3 mr-1" />
                            New Friend
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}
            {incomingRequest.length === 0 && acceptedRequest.length === 0 && (
              <NoNotificationsFound />
            )}
          </>
        )}
      </div>
    </div>
  );
}
