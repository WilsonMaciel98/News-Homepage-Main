import Article from "./Article.jsx";

function Section() {
  return (
    <div className="col-span-3 md:pt-15 pt-10">
      <ul className="w-full flex justify-between md:flex-row flex-col md:gap-0 gap-10">
        <Article
          title={"Reviving Retro PCs"}
          id={"01"}
          desc={"What happens when old PCs are given modern upgrades?"}
          img="../images/image-retro-pcs.jpg"
        />
        <Article
          title="Top 10 Laptops of 2022"
          id={"02"}
          desc={"Our best picks for various needs and budgets."}
          img="../images/image-top-laptops.jpg"
        />
        <Article
          title="The Growth of Gaming"
          id={"03"}
          desc={"How the pandemic has sparked fresh opportunities."}
          img="../images/image-gaming-growth.jpg"
        />
      </ul>
    </div>
  );
}

export default Section;
