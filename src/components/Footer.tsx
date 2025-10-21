// Importando as Imagens das redes sociais
import Image from "next/image"
import footerImage from "@/../public/images/desktop/instagram.png"
import footerImage1 from "@/../public/images/desktop/w_facebook.png"

export default function Footer() {
    return (
        <footer className="border-t border-gray-200">
            <div className="container max-w-5xl mx-auto p-4 flex items-center justify-between">
                {/* Logo */}
                <div className="text-gray-400 font-black">
                    LOGO
                </div>

                <div className="flex items-center space-x-3">
                    <a href="#" title="link do Instagram"><Image src={footerImage} alt="Instagram" className="w-7" /></a>
                    <a href="#" title="link do facebook"><Image src={footerImage1} alt="facebook" className="w-7"/></a>
                </div>
            </div>
        </footer>
    )
}