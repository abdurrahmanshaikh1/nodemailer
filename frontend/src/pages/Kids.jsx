import useProductsByCategory from '../hooks/InstanceHook';

const Kids = () => {
  const {data , isLoading , isError} = useProductsByCategory('KIDS')

  if(isLoading) return <h1>Kids page Loading.....</h1>
  if(isError) return <h1>error fetching products</h1>

  // const [products, setProducts] = useState([])
  //   console.log(products)

  // const getAllProducts = async ()=> {
  //   try {
  //     let res = await axiosInstance.get("products?category=KIDS")
  //     if(res){
  //       setProducts(res.data.products)
  //     }
  //   } catch (error) {
  //     console.log("error in pro apis", error)
  //   }
  // }
  // useEffect(() => {
  //   getAllProducts()
  // }, [])
  
  return (
     <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">Kids</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
       {data?.map((item) => (
  <div key={item._id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
    <img
      src={item.images[0]}
      alt={item.productName}
      className="w-full h-64 object-cover"
    />

    <div className="p-4 flex flex-col gap-2">
      <h2 className="text-xl font-semibold">{item.productName}</h2>
      <p className="text-gray-500">{item.description}</p>

      <p className="font-bold text-lg">
        {item.price?.currency || "INR"} {item.price?.amount?.toFixed(2) || "0.00"}
      </p>

      <div className="flex gap-2 items-center">
        <span className="font-semibold">Colors:</span>
        {item.colors?.map((color, idx) => (
          <span
            key={idx}
            className="w-5 h-5 rounded-full border"
            style={{ backgroundColor: color }}
          ></span>
        ))}
      </div>

      <div className="flex gap-2 items-center">
        <span className="font-semibold">Sizes:</span>
        {item.sizes?.map((size, idx) => (
          <span key={idx} className="px-2 py-1 border rounded text-sm">
            {size}
          </span>
        ))}
      </div>
    </div>
  </div>
))}

      </div>
    </div>
  )
}

export default Kids