export const ProductCard = ({ item }) => {
    return (
        <div className="w-full rounded-xl bg-white py-4 shadow-md sm:w-72 xl:[h:30.75 rem]">
            <div className="group h-56 w-full overflow-hidden">
                <img
                    src={item.img}
                    alt={item.name}
                    className="h-full w-full object-contain p-2 transition-transform duration-300 ease-in-out group-hover:scale-110"
                />
            </div>
            <div>
                <span>Size: </span>
                <span>{item.size}</span>
            </div>
            <div>
                <span>Color: </span>
                <span>{item.color}</span>
            </div>
            <div>
                <span>Price: </span>
                <span>${item.prize}</span>
            </div>
            <div>
                <span>Size: </span>
                <span>{item.size}</span>
            </div>

            <button>Add To Cart</button>
        </div>

    )
}



