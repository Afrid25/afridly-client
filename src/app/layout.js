import "./globals.css";

export const metadata = {
  title: "Afridly",
  description:
    "Afridly is an early-stage software company in Chattogram, Bangladesh.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
