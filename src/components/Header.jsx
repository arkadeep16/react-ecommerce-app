import { Link } from "react-router";

const Header = () => {
  return (
    <>
      <header className="border-b border-[#f3f3f3]">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between px-6 py-[18px]">
          <Link to="/">
            <div className="flex items-center gap-0.5 text-[22px] font-extrabold text-[#252525]">
              Co
              <span className="-mx-0.5 inline-block -translate-y-1.5 text-xl text-[#509e2f]">
                🌱
              </span>
              kpal
            </div>
          </Link>
          <div className="flex items-center gap-10">
            {/* NAVBAR */}
            <nav className="flex items-center gap-9 sm:flex">
              <Link
                to="/"
                className="text-sm font-semibold text-[#509e2f] transition-colors hover:text-[#253d4e]"
              >
                Home
              </Link>
              <Link
                to="/checkout"
                className="text-sm font-semibold text-[#a1a1a1] transition-colors hover:text-[#253d4e]"
              >
                Cart
              </Link>
            </nav>
            <div className="flex items-center gap-7">
              <img
                className="size-10 rounded-full border-2 border-[#509e2f] object-cover"
                src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=100&h=100&fit=crop&crop=faces"
                alt="User avatar"
              />
            </div>
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;
