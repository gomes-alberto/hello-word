import Image from "next/image"

import resortImage1 from "@/../public/images/desktop/image-gallery-cone.jpg"
import resortImage2 from "@/../public/images/desktop/image-graphic-design.jpg"
import resortImage3 from "@/../public/images/desktop/image-gallery-orange.jpg"
import resortImage4 from "@/../public/images/desktop/image-gallery-sugarcubes.jpg"

export default function Resort() {
    return (
        <main>
            <section className="container max-w-5xl mx-auto px-4 py-10">

                <div>
                    <h3 className="text-2xl text-gray-500 font-semibold text-center mb-8">Conheça mais resorts</h3>

                    <div className="md:grid md:grid-cols-4 md:grid-rows-2 md:gap-6 space-y-6 md:space-y-0">

                        <div className="relative resortImage1 md:col-span-2 md:row-span-2 rounded-lg overflow-hidden">
                            <div className="absolute bottom-0 pl-4 pb-4 text-gray-600 font-bold">
                                Beach Park Resort
                            </div>

                            <Image src={resortImage1} alt="" className="w-full h-full object-cover" />
                        </div>

                        <div className="relative resortImage2 md:col-span-2 md:h-40 rounded-lg overflow-hidden">
                            <div className="absolute bottom-0 pl-4 pb-4 text-gray-600 font-bold">
                                Beach Park Resort
                            </div>

                            <Image src={resortImage2} alt="" className="w-full h-full object-cover" />
                        </div>
                        
                        <div className="relative resortImage3 rounded-lg overflow-hidden">
                            <div className="absolute bottom-0 pl-4 pb-4 text-gray-600 font-bold">
                                Beach Park Resort
                            </div>

                            <Image src={resortImage3} alt="" className="w-full h-full object-cover" />
                        </div>
                        <div className="relative resortImage4 rounded-lg overflow-hidden">
                            <div className="absolute bottom-0 pl-4 pb-4 text-gray-600 font-bold">
                                Beach Park Resort
                            </div>

                            <Image src={resortImage4} alt="" className="w-full h-full object-cover"  />
                        </div>

                    </div>
                </div>

            </section>
        </main>
    )
}