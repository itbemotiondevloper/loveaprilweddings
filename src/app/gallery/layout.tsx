import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Weddings & Gallery",
  description:
    "Explore concept imagery and visual inspiration across ceremonies, architectural décor, couples, celebrations, and destination settings.",
};

export default function GalleryLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
