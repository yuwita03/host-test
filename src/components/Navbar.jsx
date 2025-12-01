export default function Navbar() {
    return (

        <nav className="w-full shadow-md py-4 px-8 flex items-center justify-between font-grotesk bg-[#020617] text-white font-jersey">
            <div className="flex gap-10">
            <a className="text-lg hover:text-[#3B1B7A] cursor-pointer underline">Nekoyu</a>
            
            <h1 className="text-lg">Creative Designer & Developer </h1>
            </div>
            <div>
            <ul className="flex gap-6 text-lg">
                <li className="cursor-pointer hover:text-[#3B1B7A] transition">Works</li>
                <li className="cursor-pointer hover:text-[#3B1B7A] transition">About</li>
                <li className="cursor-pointer hover:text-[#3B1B7A] transition">Contacts</li>
            </ul>
            </div>
        </nav>

    );
}
