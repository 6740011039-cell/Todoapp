import Image from "next/image";

interface Product {
  id: number;
  title: string;
  price: number;
  image: string;
}

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="bg-white border border-indigo-200 rounded-2xl shadow-md p-6 hover:shadow-xl transition">
      
      <div className="flex justify-center">
        <Image
          src={product.image}
          alt={product.title}
          width={200}
          height={200}
          className="object-contain h-52"
        />
      </div>

      <h3 className="mt-4 text-gray-800 font-semibold line-clamp-2">
        {product.title}
      </h3>

      <div className="flex justify-between items-center mt-5">
        <h2 className="text-lg font-bold text-blue-600">
    {product.price}
</h2>

        <button className="bg-indigo-500 text-white px-4 py-2 rounded-lg text-sm hover:bg-indigo-600 transition ">
          Add to Cart
        </button>
      </div>
    </div>
  );
}