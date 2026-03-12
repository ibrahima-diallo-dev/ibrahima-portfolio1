import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Ibrahima Saidou Diallo — Developpeur Web Junior",
    short_name: "Ibrahima Diallo",
    description:
      "Portfolio de Ibrahima Saidou Diallo, developpeur web junior base a Dakar. React.js, Python, Django, WordPress.",
    start_url: "/fr",
    display: "standalone",
    background_color: "#050505",
    theme_color: "#6ee7b7",
    icons: [
      {
        src: "/icon",
        sizes: "32x32",
        type: "image/png",
      },
    ],
  };
}
