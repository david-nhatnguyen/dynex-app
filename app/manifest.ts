import type { MetadataRoute } from "next";
import { pageDescription, siteName } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteName,
    short_name: siteName,
    description: pageDescription,
    start_url: "/",
    display: "standalone",
    background_color: "#0e1b2c",
    theme_color: "#0e1b2c",
    lang: "en",
    icons: [
      {
        src: "/images/icons/android-icon-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/images/icons/apple-icon-180x180.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
