import TopNav from "./TopNav";
export default function Layout({ title, children }) {
  return (
    <div className="min-h-screen">
     <TopNav />

      <main className="px-8 py-6 max-w-7xl mx-auto">
        {children}
      </main>
    </div>
  );
}