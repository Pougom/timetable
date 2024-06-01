import { Button } from "@mui/material";

export default function ErrorPage({ error, resetErrorBoundary }: { error: Error; resetErrorBoundary: () => void }) {
  console.error("Global Error: ", error);

  return (
    <div className="h-full flex items-center justify-center">
      <div role="alert" className="space-y-5 flex flex-col">
        <h1>Something went wrong...</h1>

        <pre className="text-red-600 text-center">{error.message}</pre>

        <Button variant="contained" color="error" onClick={resetErrorBoundary}>
          Try again
        </Button>
      </div>
    </div>
  );
}
