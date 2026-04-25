import "./globals.css";

export const metadata = {
  title: "schild.swf",
  description: "Ruffle player for schild.swf",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
