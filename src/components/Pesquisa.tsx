export default function Pesquisa() {
    return (
        <footer className="py-20">
            <div className="container max-w-5xl mx-auto px-4 flex justify-center">

                <form action="#" className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                        {/* Primeiro Select */}
                    <select title="selecionar" name="" id="" className="bg-gray-50 px-3 py-2 border border-gray-300 rounded text-gray-500"> 
                        <option value="">Escolha estado</option>
                    </select>

                    <select title="selecionar" name="" id="" className="bg-gray-50 px-3 py-2 border border-gray-300 rounded text-gray-500"> 
                        <option value="">Escolha estado</option>
                    </select>

                    <button className="col-span-2 lg:col-span-1 inline-flex items-center justify-center text-yellow-900 bg-yellow-500 font-medium px-3 py-2">
                        Pesquisar resorts
                    </button>

                </form>
            
            </div>
        </footer>
    )
}