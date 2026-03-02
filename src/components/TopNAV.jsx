export default function TopNav() {
  return (
    <nav className="flex justify-between items-center px-8 py-4 border-b">
      <span className="font-semibold text-lg">
        Peer Review Platform
      </span>

      <div className="flex gap-4 text-sm text-gray-600">
        <button className="hover:text-black">Dashboard</button>
        <button className="hover:text-black">Projects</button>
        <button className="hover:text-black">Logout</button>
      </div>
    </nav>
  );
}