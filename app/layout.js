import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Cognitive Resilience - Stress Management",
  description: "Practical strategies to manage academic stress",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
        {/* Chart.js is loaded dynamically when needed, or we can load it here */}
        <script src="https://cdn.jsdelivr.net/npm/chart.js" async defer></script>
      </head>
      <body className={inter.className}>
        {children}
      </body>
    </html>
  );
}
