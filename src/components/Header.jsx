
const Header = () => {
    return (
        <header className="w-full bg-lime-200">
            <div className="mx-auto flex h-22 w-full items-center justify-between px-2 xl:w-5/6">
                <h2 className="text-2xl font-bold xl:text-3xl">MegaStore</h2>
                <span className="flex items-center justify-center sticky top-7 w-6 ml-2 h-6 p-1 text-[20px] rounded-2xl "></span>
                <i className="bx bx-cart cursor-pointer text-3xl transition-colors hover:text-green-900 xl:text-4xl"></i>
            </div>
        </header>
    )
}

export default Header