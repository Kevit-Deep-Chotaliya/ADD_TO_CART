export const ProductCard = ({ item }) => {
    return (
        <div>
            <div>
                <img src={item.img} alt={item.name} />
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



