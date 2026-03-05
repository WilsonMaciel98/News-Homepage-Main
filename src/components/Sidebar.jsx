function Sidebar(){
    return(
        <div className="bg-slate-900 px-6 py-8 flex flex-col gap-8">
            <h2 className="text-amber-400 font-bold text-4xl">New</h2>
            <ul className=" h-full">
                <li className="flex flex-col gap-1 border-b-gray-400 border pb-8">
                    <h3 className="text-white font-bold text-lg cursor-pointer hover:text-amber-400 transition-all duration-200 ease-in-out">Hydrogen VS Eletric Cars</h3>
                    <p className="text-sm text-gray-400">Will hydrogen-fueled cars ever catch up to EVs?</p>
                </li>
                <li className="flex flex-col gap-1 justify-center py-8">
                    <h3 className="text-white font-bold text-lg cursor-pointer hover:text-amber-400 transition-all duration-200 ease-in-out">The Downsides of AI Artistry</h3>
                    <p className="text-sm text-gray-400">What are the possible adverse effects of on-demand AI image generation?</p>
                </li>
                <li className="flex flex-col gap-1 justify-end border-t-gray-400 border pt-8">
                    <h3 className="text-white font-bold text-lg cursor-pointer hover:text-amber-400 transition-all duration-200 ease-in-out">Is VC Funding Drying Up?</h3>
                    <p className="text-sm text-gray-400">Private funding by VC firms is down 50% YOY. We take a look at what that means.</p>
                </li>
            </ul>

        </div>
    )
}

export default Sidebar