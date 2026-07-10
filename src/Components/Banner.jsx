const Banner = () => {
  return (
    <div className="section-container bg-linear-to-r from-indigo-500 from-0% to-100%">
      <div className="py-24 flex flex-col md:flex-row justify-between items-center gap-8">
        {/* left side */}
        <div className="md:w-1/2 space-y-8 px-4">
          <h2 className="md:text-5xl text-4xl font-bold leading-snug">Get the tastiest and freshest <span className="text-blue">food</span> ever</h2>
          <p className="text-xl text-">Where each bite gives the taste of indian spices</p>
        </div>
        {/* right side */}
        <div className="md:w-1/2 ">
          <img src="/images/home/banner.png" alt="img" className="rounded-full" />
          <div className="flex flex-col md:flex-row items-center justify-around gap-4 -mt-14">
            <div className="bg-[#ffffff] px-3 py-2 rounded-2xl flex items-center gap-3 shadow-sm w-64 z-10 isolation-isolate">
              <div className="w-20 h-20 bg-[#ffffff] rounded-2xl flex items-center justify-center p-1 shrink-0">
                <img src="/images/home/category/img1.png" alt="img" className="rounded-xl w-full h-full object-cover" />
              </div>
              <div className="space-y-1">
                <h5 className="font-medium mb-1 text-black">Burger</h5>
                <div className="rating rating-sm">
                  <input type="radio" name="rating-2" className="mask mask-star-2 bg-orange-400" aria-label="1 star" />
                  <input type="radio" name="rating-2" className="mask mask-star-2 bg-orange-400" aria-label="2 star" defaultChecked />
                  <input type="radio" name="rating-2" className="mask mask-star-2 bg-orange-400" aria-label="3 star" />
                  <input type="radio" name="rating-2" className="mask mask-star-2 bg-orange-400" aria-label="4 star" />
                  <input type="radio" name="rating-2" className="mask mask-star-2 bg-orange-400" aria-label="5 star" />
                </div>
                <p className="text-red">$78.00</p>
              </div>
            </div>
            <div className="hidden sm:flex bg-[#ffffff] py-2 px-3 rounded-2xl items-center gap-4 shadow-md w-64 z-10 isolation-isolate">
              <div className="w-20 h-20 bg-[#ffffff] rounded-2xl flex items-center justify-center p-1 shrink-0">
                <img src="/images/home/category/img2.png" alt="img" className="rounded-xl w-full h-full object-cover" />
              </div>
              <div className="space-y-2">
                <h5 className="font-medium mb-1 text-black">Sandwich</h5>
                <div className="rating rating-sm">
                  <input type="radio" name="rating-2" className="mask mask-star-2 bg-orange-400" aria-label="1 star" />
                  <input type="radio" name="rating-2" className="mask mask-star-2 bg-orange-400" aria-label="2 star" defaultChecked />
                  <input type="radio" name="rating-2" className="mask mask-star-2 bg-orange-400" aria-label="3 star" />
                  <input type="radio" name="rating-2" className="mask mask-star-2 bg-orange-400" aria-label="4 star" />
                  <input type="radio" name="rating-2" className="mask mask-star-2 bg-orange-400" aria-label="5 star" />
                </div>
                <p className="text-red">$78.00</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
export default Banner