import { useEffect, useState } from "react";

interface MediaPreviewProps {
  file?: File;
  width?: string | number | undefined;
  height?: string | number | undefined;
}

export default function MediaPreview({ file, width, height }: MediaPreviewProps) {
  const [preview, setPreview] = useState<string | null>(null);

  useEffect(() => {
    if (!file) {
      setPreview(null);
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result as string);
    };
    reader.readAsDataURL(file);

    // Cleanup function
    return () => {
      reader.onloadend = null;
    };
  }, [file]);

  if (!preview) return null;

  const commonProps = {
    src: preview,
    className: "object-cover w-full h-full",
    width,
    height,
  };

  if (file?.type.startsWith("video")) {
    return <video {...commonProps} controls={false} autoPlay loop muted />;
  } else if (file?.type.startsWith("image")) {
    return <img {...commonProps} alt="Preview" />;
  } else {
    return <p>Unsupported file type</p>;
  }
}
