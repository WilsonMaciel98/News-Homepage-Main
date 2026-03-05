function Article({ id, title, img, desc }) {
  return (
    <>
      <article className="flex gap-6 md:px-2 px-0">
        <img className="w-24 shrink-0" src={img} alt="" />
        <div className="flex flex-col justify-between">
          <span className="text-4xl font-bold text-red-400">{id}</span>
          <h4 className="text-lg font-bold hover:text-red-400 transition-all duration-200 ease-in-out cursor-pointer">
            {title}
          </h4>
          <p className="text-slate-700">{desc}</p>
        </div>
      </article>
    </>
  );
}

export default Article;
