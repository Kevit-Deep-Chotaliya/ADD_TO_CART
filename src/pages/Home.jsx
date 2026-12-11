import { Products } from "../data/Products"
import { ProductCard } from "../components/ProductCard"

const Home = () => {
    return (
        <div>
            {Products.map((item) => {
                return <ProductCard key={item.id} item={item}/>
            })}
        </div>
    )
}

export default Home