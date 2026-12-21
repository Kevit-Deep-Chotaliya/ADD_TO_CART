import { Products } from "../data/Products"
import { ProductCard } from "../components/ProductCard"

const Home = () => {
    return (
        <div>
            <div>
                
            </div>

            <div className="flex flex-wrap items-center justify-between px-4 gap-5 w-full mx-auto my-24 xl:w-10/12">
                {Products.map((item) => {
                    return <ProductCard key={item.id} item={item} />
                })}
            </div>
        </div>
    )
}

export default Home