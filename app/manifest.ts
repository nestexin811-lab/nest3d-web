import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return { name: "Nest3D", short_name: "Nest3D", start_url: "/", display: "browser", background_color: "#0E0F11", theme_color: "#0E0F11", icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }] };
}
