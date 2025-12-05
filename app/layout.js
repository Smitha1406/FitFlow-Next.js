import "./globals.css";
import Header from "../components/Header";

export const metadata = {
  title: "FitFlow",
  description: "Responsive Next.js App with TailwindCSS",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="relative overflow-x-hidden">
        {/* Decorative blurred color blobs (behind everything) */}
        <div aria-hidden="true" className="fixed inset-0 -z-10 pointer-events-none">
          {/* left-top blob */}
          <svg className="bg-blob absolute left-[-12%] top-[-8%] w-[540px] h-[540px]" viewBox="0 0 600 600" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g opacity="0.85" filter="url(#b)">
              <path d="M300 0C373.228 0 422 50.7724 422 124C422 197.228 373.228 248 300 248C226.772 248 178 197.228 178 124C178 50.7724 226.772 0 300 0Z" fill="#18C6B8"/>
            </g>
            <defs>
              <filter id="b" x="0" y="0" width="600" height="600" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                <feGaussianBlur stdDeviation="40" />
              </filter>
            </defs>
          </svg>

          {/* right-bottom blob */}
          <svg className="bg-blob absolute right-[-8%] bottom-[-6%] w-[640px] h-[640px]" viewBox="0 0 600 600" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g opacity="0.85" filter="url(#a)">
              <path d="M300 0C399.247 0 476 76.7533 476 176C476 275.247 399.247 352 300 352C200.753 352 124 275.247 124 176C124 76.7533 200.753 0 300 0Z" fill="#6C63FF"/>
            </g>
            <defs>
              <filter id="a" x="0" y="0" width="600" height="600" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                <feGaussianBlur stdDeviation="56" />
              </filter>
            </defs>
          </svg>
        </div>

        <Header />

        {/* FIX: Add padding-top so content doesn't hide behind header */}
        <main className="pt-[140px] md:pt-[160px] p-4 md:p-10 max-w-6xl mx-auto">
          {children}
        </main>
      </body>
    </html>
  );
}
