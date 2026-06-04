import ProductDetails from '@/components/ProductDetails';
import dbConnect from '@/lib/mongodb';
import Product from '@/models/product';

const ProductDetailPage = ({ product }) => {
  return <ProductDetails product={product} />;
};

export default ProductDetailPage;

export const getServerSideProps = async ({ params }) => {
  await dbConnect();
  
  try {
    const product = await Product.findById(params.id).lean();
    
    if (!product) {
      return {
        notFound: true,
      };
    }

    return {
      props: {
        product: JSON.parse(JSON.stringify(product)),
      },
    };
  } catch (error) {
    return {
      notFound: true,
    };
  }
};

