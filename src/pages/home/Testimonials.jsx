import { FaStar } from "react-icons/fa"

const Testimonials = () => {
    return (
        <div className="section-container">
            <div className="flex flex-col md:flex-row items-center justify-between gap-12">
                <div className="md:w-1/2 ">
                    <img src="/images/home/testimonials/testimonials.avif"
                        className="rounded-full"
                        alt=""
                    />
                </div>
                <div className="md:w-1/2">
                    <div className="text-left">
                        <p className="subtitle">Testimonials</p>
                        <h3 className="title">Know what our customers say about us</h3>
                        <blockquote className="my-5 text-secondary leading-[30px]">"I had the great experience in ordering the food from this app.The customer service is best provided here!"</blockquote>
                        <div className="flex items-center gap-4 flex-wrap">
                            {/* testimonial avatar from daisyui */}
                            <div className="avatar-group -space-x-6">
                                <div className="avatar">
                                    <div className="w-12">
                                        <img src="/images/home/testimonials/avatar.jpg" />
                                    </div>
                                </div>
                                <div className="avatar">
                                    <div className="w-12">
                                        <img src="https://img.daisyui.com/images/profile/demo/wonderperson@192.webp" />
                                    </div>
                                </div>
                                <div className="avatar">
                                    <div className="w-12">
                                        <img src="/images/home/testimonials/avatar.jpg" />
                                    </div>
                                </div>
                            </div>
                            <div className="space-y-1">
                                <h5 className="text-lg font-semibold">Customer Feedback</h5>
                                <div className="flex items-center gap-2">
                                    <FaStar className="text-yellow-400" />
                                    <span className="font-medium">4.9</span>
                                    <span className="text-[#807E7E]">(10.2K reviews)</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default Testimonials