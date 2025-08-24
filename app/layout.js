// app/layout.js
import './globals.css';
import Navbar from '@/components/Navbar'; // import Navbar here

export const metadata = {
  title: 'Roommate Finder',
  description: 'Find your perfect roommate easily',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-800 font-sans">
        <Navbar />  {/* Navbar will now appear on all pages automatically */}
        {children}
      </body>
    </html>
  );
}
