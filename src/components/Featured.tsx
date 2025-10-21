import Image from "next/image"
import featuredImage from "@/../public/images/desktop/image-transform.jpg"

export default function Featured() {
    return (
        <main>
            <section className="container max-w-5xl mx-auto px-4 py-20">
                <div className="flex flex-col-reverse lg:flex-row">
                    <div className="lg:pr-10">
                        <div className="text-sm text-gray-400 font-medium">RESORT EM DESTAQUE</div>
                        <div className="text-2xl">Ecoresort Praia do Forte Bahia</div>
                        <div className="text-sm text-gray-400 font-medium mt-2">Hotel qualidade 5 estrelas</div>
                        <div className="text-sm text-gray-400 font-medium mt-4">
                            <p className="mb-4">
                                Lorem ipsum dolor sit amet 
                                consectetur adipisicing elit. 
                                Nihil obcaecati repudiandae 
                                laboriosam accusantium 
                                cupiditate delectus fugit 
                                mollitia, at, assumenda 
                                excepturi totam dolorum 
                                quia natus corrupti illum, 
                                dolor nulla odit vitae.
                                Lorem ipsum dolor sit amet 
                                consectetur adipisicing elit. 
                                Nihil obcaecati repudiandae 
                                laboriosam accusantium 
                                cupiditate delectus fugit 
                                mollitia, at, assumenda 
                                excepturi totam dolorum 
                                quia natus corrupti illum, 
                                dolor nulla odit vitae.
                            </p>

                            <p>
                                Lorem ipsum dolor sit amet 
                                consectetur adipisicing elit. 
                                Nihil obcaecati repudiandae 
                                laboriosam accusantium 
                                cupiditate delectus fugit 
                                mollitia, at, assumenda 
                                excepturi totam dolorum 
                                quia natus corrupti illum, 
                                dolor nulla odit vitae.
                            </p>

                            <div className="mt-4">

                                <button className="text-yellow-900 bg-yellow-500 font-medium px-3 py-2">
                                    Pesquisar resorts
                                </button>
                            </div>

                        </div>
                    </div>

                    <div className="imageResort flex-shrink-0 lg:ml-auto mb-5 lg:mb-0">
                        <Image src={featuredImage} alt="Ovo" className="w-100"/>
                    </div>

                    
                </div>
            </section>
        </main>
    )
}