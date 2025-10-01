import React from "react";

export default function Avatar({
  src,
  size = 24,
}: {
  src: string;
  size?: number;
}) {
  return (
    <img
      src={src}
      alt="avatar"
      width={size}
      height={size}
      className="rounded-full border-white shadow-sm"
    />
  );
}
