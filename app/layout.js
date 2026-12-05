import "./globals.css";

export const metadata = {
  title: "The Thing at the Edge of the Light",
  description: "On the horror of the unknown.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
