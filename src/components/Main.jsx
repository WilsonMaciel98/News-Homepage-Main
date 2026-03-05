function Main() {
  return (
    <div className="col-span-2 flex flex-col gap-6">
      <img
        className="hidden md:block"
        src="../images/image-web-3-desktop.jpg"
        alt=""
      />
      <img
        className="block md:hidden"
        src="../images/image-web-3-mobile.jpg"
        alt=""
      />
      <div className="grid grid-cols-1 md:grid-cols-2 md:gap-0 gap-5">
        <h1 className="font-bold md:text-5xl text-4xl md:w-80 w-full">The Bright Future of Web 3.0?</h1>
        <div className="flex flex-col justify-between md:pr-20 md:gap-0 gap-5">
          <p className="text-slate-700 text-sm">
            We dive into the next evolution of the web that claims to put the
            power of the platforms back into the hands of the people. But is it
            really fulfilling its promise?
          </p>
          <button className="bg-red-400 py-2.5 w-40 uppercase font-bold text-slate-900 tracking-widest text-sm cursor-pointer hover:bg-slate-900 hover:text-white transition-all duration-500 ease-in-out">
            Read More
          </button>
        </div>
      </div>
    </div>
  );
}

export default Main;
