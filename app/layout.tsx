import "@fontsource-variable/newsreader";
import "@fontsource-variable/newsreader/wght-italic.css";
import "@fontsource-variable/manrope";
import "@fontsource-variable/caveat";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import "./demos/demo.css";
export const metadata = {
  metadataBase: new URL("https://anshtiwari.vercel.app"),
  alternates: { canonical: "/" },
  title: "Ansh Tiwari — Full-stack Web Developer",
  description:
    "Explore Ansh Tiwari’s Next.js and Node.js projects, interactive demos and experience in web development.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
