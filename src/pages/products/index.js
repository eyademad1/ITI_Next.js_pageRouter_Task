import ProductCard from '@/components/ProductCard';
import dbConnect from '@/lib/mongodb';
import Product from '@/models/product';
import Link from 'next/link';
import { useSession } from "next-auth/react";

const ProductsPage = ({ products }) => {
  const { data: session } = useSession();

  return (
    <div className="container my-5">
      <div className="d-flex justify-content-between align-items-center mb-5">
        <h1 className="fw-bold m-0">Our Products</h1>
        {session && (
          <Link href="/products/new" className="btn btn-success">Add New Product</Link>
        )}
      </div>
      <div className="row g-4">
        {products.map((product) => (
          <div key={product._id} className="col-12 col-sm-6 col-md-4 col-lg-3">
            <ProductCard product={product} />
          </div>
        ))}
      </div> 
    </div>
  );
};

export default ProductsPage;

export const getServerSideProps = async () => {
  await dbConnect();
  
  let products = await Product.find({}).lean();
  
 

  return {
    props: {
      products: JSON.parse(JSON.stringify(products)),
    },
  };
};
