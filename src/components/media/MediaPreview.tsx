import { useEffect, useState } from "react";

export default function MediaPreview({
  file,
  width,
  height,
}: {
  file: File;
  width?: string | number;
  height?: string | number;
}) {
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
  }, [file]);

  if (!preview) return null;
  if (file?.type.startsWith("video")) {
    return (
      <video
        src={preview}
        controls={false}
        autoPlay={true}
        loop={true}
        muted={true}
        className="w-full object-cover"
        width={width}
        height={height}
      />
    );
  } else if (file?.type.startsWith("image")) {
    return (
      <img
        src={preview}
        alt="Preview"
        className="w-full h-full object-cover"
        width={width}
        height={height}
      />
    );
  } else {
    return <p>Unsupported file type</p>;
  }
}
