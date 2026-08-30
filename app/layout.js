import './globals.css';

export const metadata = {
  title: 'LMS Reports',
  description: 'Student and course dashboard',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        <div className="mx-auto max-w-[1400px] px-4 py-6 sm:px-6 lg:px-10">
          {children}
        </div>
      </body>
    </html>
  );
}
