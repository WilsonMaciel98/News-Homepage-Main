function Navbar({ state, setState }) {
  return (
    <>
      <div
        className={`md:hidden fixed inset-0 z-40 bg-black/50 transition-all duration-500 ${
          state ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={() => setState(false)}
      >
        <nav
          className={`absolute right-0 top-0 bg-white h-screen w-[70%] p-8 flex flex-col gap-8 transition-all duration-500 ${
            state ? "translate-x-0" : "translate-x-full"
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          <button onClick={() => setState(false)} className="self-end">
            <img
              className={`${
                state ? "opacity-100 rotate-0" : "opacity-0 rotate-90"
              } transition-all duration-500 ease-in-out`}
              src="../images/icon-menu-close.svg"
              alt="Close Menu"
            />
          </button>
          <ul className="flex flex-col gap-6">
            <li>
              <a
                className="text-slate-800 text-xl hover:text-orange-700 transition-all duration-200 ease-in-out"
                href=""
              >
                Home
              </a>
            </li>
            <li>
              <a
                className="text-slate-800 text-xl hover:text-orange-700 transition-all duration-200 ease-in-out"
                href=""
              >
                New
              </a>
            </li>
            <li>
              <a
                className="text-slate-800 text-xl hover:text-orange-700 transition-all duration-200 ease-in-out"
                href=""
              >
                Popular
              </a>
            </li>
            <li>
              <a
                className="text-slate-800 text-xl hover:text-orange-700 transition-all duration-200 ease-in-out"
                href=""
              >
                Trending
              </a>
            </li>
            <li>
              <a
                className="text-slate-800 text-xl hover:text-orange-700 transition-all duration-200 ease-in-out"
                href=""
              >
                Categories
              </a>
            </li>
          </ul>
        </nav>
      </div>
      <nav className="hidden md:block ">
        <ul className="flex gap-10">
          <li>
            <a
              className="text-slate-700 hover:text-orange-700 transition-all duration-200 ease-in-out"
              href=""
            >
              Home
            </a>
          </li>
          <li>
            <a
              className="text-slate-700 hover:text-orange-700 transition-all duration-200 ease-in-out"
              href=""
            >
              New
            </a>
          </li>
          <li>
            <a
              className="text-slate-700 hover:text-orange-700 transition-all duration-200 ease-in-out"
              href=""
            >
              Popular
            </a>
          </li>
          <li>
            <a
              className="text-slate-700 hover:text-orange-700 transition-all duration-200 ease-in-out"
              href=""
            >
              Trending
            </a>
          </li>
          <li>
            <a
              className="text-slate-700 hover:text-orange-700 transition-all duration-200 ease-in-out"
              href=""
            >
              Categories
            </a>
          </li>
        </ul>
      </nav>
    </>
  );
}

export default Navbar;
