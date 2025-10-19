export default function Banner() {
    return (
        <main>
            <div className="banner">
                <div className="container mx-auto px-4 h-full flex items-center justify-center">
                    
                    <div>
                        <div className="text-center">
                            <h1 className="text-gray-200 text-3xl mb-1">Onde você quer ir?</h1>
                            <p className="text-green-100">
                                Escolha o estado e a 
                                cidade para achar os melhores resort
                            </p>
                        </div>

                        {/* Formulário */}
                        <div className="mt-7">
                            <form action="#" className="space-x-4">
                                {/* Primeiro Select */}
                                <select title="selecionar" name="" id="" className="bg-gray-50 px-3 py-2 border border-gray-300 rounded text-gray-500"> 
                                    <option value="">Escolha estado</option>
                                </select>

                                <select title="selecionar" name="" id="" className="bg-gray-50 px-3 py-2 border border-gray-300 rounded text-gray-500"> 
                                    <option value="">Escolha estado</option>
                                </select>

                                <button className="text-yellow-900 bg-yellow-500 font-medium px-3 py-2">
                                    Pesquisar resorts
                                </button>
                            </form>
                        </div>
                    </div>
                    
                </div>
            </div>
        </main>
    )
}
