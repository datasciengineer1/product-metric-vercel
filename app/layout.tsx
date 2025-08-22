export const metadata = {
  title: "Metric Trees MVP",
  description: "NSM + What-if + RAG on Vercel (single app)",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: 'ui-sans-serif, system-ui', padding: 16, maxWidth: 960, margin: '0 auto' }}>
        {children}
      </body>
    </html>
  );
}