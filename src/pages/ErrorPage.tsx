import { Button } from "@mui/material";
import { useRouteError } from "react-router-dom";

export default function ErrorPage({ resetErrorBoundary }: { resetErrorBoundary: () => void }) {
  const error = useRouteError() as Error;
  console.error("Global Error: ", error);

  return (
    <div className="flex h-full items-center justify-center">
      <div role="alert" className="flex flex-col space-y-5">
        <h1>Something went wrong...</h1>

        <pre className="text-center text-red-600">{error?.message || "Unknown Error"}</pre>

        <Button variant="contained" color="error" onClick={resetErrorBoundary}>
          Try again
        </Button>
      </div>
    </div>
  );
}
