import { Loader2Icon } from "lucide-react";
import { useThemeStore } from "../store/useThemeStore";

export default function PageLoader() {
  const { theme } = useThemeStore();
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center gap-4"
      data-theme={theme}
    >
      <Loader2Icon className="animate-spin size-20 text-primary" />
      <h1 className="text-4xl font-bold tracking-tight text-center">
        Loading <span className="animate-pulse">...</span>
      </h1>
    </div>
  );
}
