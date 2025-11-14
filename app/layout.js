export const metadata = {
  title: 'NextJS Homework – userXX',
  description: 'Counters, GitHub link, and FakeStore search',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: 'system-ui, Arial, sans-serif', lineHeight: 1.5 }}>
        {children}
      </body>
    </html>
  );
}
