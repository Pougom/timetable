import { CircularProgress } from "@mui/material";

export default function LoadingPage() {
  return (
    <div className="h-full flex items-center justify-center">
      <CircularProgress color="secondary" />
    </div>
  );
}
