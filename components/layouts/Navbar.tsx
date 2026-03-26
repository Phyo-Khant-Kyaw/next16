import Link from "next/link";

function Navbar() {
  return (
    <nav className="bg-blue-700">
      <div className="container mx-auto py-2 flex justify-between">
        <div>
          <img
            src="/logo.png"
            loading="lazy"
            alt="logo"
            className="w-10 h-10"
          />
        </div>
        <div className="flex gap-4">
          <Link
            href="/login"
            className="px-4 py-2 text-white hover:bg-blue-500 rounded"
          >
            Login
          </Link>
          <Link
            href="/signup"
            className="px-4 py-2 text-white hover:bg-blue-500 rounded"
          >
            Sign Up
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
