import fs from "node:fs";
import path from "node:path";

export default function Page() {
  const stitchHtml = fs.readFileSync(
    path.join(process.cwd(), ".stitch", "homepage.html"),
    "utf8",
  );
  const responsiveOverrides = `
    <style>
      header a[data-path="landing-page"] span:first-child { white-space: nowrap; }
      header img[alt="Profile"] { display: none; }
      @media (max-width: 1100px) {
        header nav { display: none !important; }
        header > div { padding-left: 1.5rem !important; padding-right: 1.5rem !important; }
      }
      @media (max-width: 640px) {
        header > div { height: 4.5rem !important; padding-left: 1rem !important; padding-right: 1rem !important; }
        header a[data-path="landing-page"] span:first-child { font-size: 1rem !important; }
        header a[data-path="login"] { display: none !important; }
        header a[data-path="signup"] { padding: .6rem .85rem !important; white-space: nowrap; }
        main { padding-top: 4.5rem !important; }
        main section:first-child { margin-top: -4.5rem !important; }
        main section:first-child > div { min-height: 100svh !important; }
        main section:first-child .max-w-2xl { max-width: 100% !important; }
      }
    </style>
  `;
  const html = stitchHtml.replace(
    "</head>",
    `${responsiveOverrides}</head>`,
  );

  return (
    <iframe
      title="Make My Marriage"
      srcDoc={html}
      className="fixed inset-0 h-dvh w-full border-0"
    />
  );
}
