export default function Header() {
    return (
        <header>
            <div className="container mx-auto px-4 h-24 flex items-center">
                {/* Logo */}
                <div className="font-black">
                    LOGO
                </div>

                {/* Menu */}
                <ul className="ml-auto">
                    <li>
                        <a href="#" className="text-sm text-gray-600 hover:text-gray-800 hover:underline">Como reservar</a>
                        <a href="#" className="text-sm text-gray-600 hover:text-gray-800 hover:underline">Sobre nós</a>
                        <a href="#" className="text-sm text-gray-600 hover:text-gray-800 hover:underline">Informações</a>
                        <a href="#" className="text-sm text-gray-600 hover:text-gray-800 hover:underline">Contacto</a>
                    </li>
                </ul>

            </div>
        </header>
    )
}