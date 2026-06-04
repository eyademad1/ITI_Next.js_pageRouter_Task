import Link from 'next/link';
import Image from "next/image";

const ProductCard = ({ product }) => {
  return (
    <div className="card h-100 shadow-sm">
      {/* <img 
        src={product.thumbnail} 
        className="card-img-top p-2" 
        alt={product.title} 
        style={{ height: '200px', objectFit: 'contain' }}
      /> */}
      <Image src={product.thumbnail} alt={product.title} className="card-img-top p-2"   width={80} height={80} style={{ height: '200px', objectFit: 'contain' }} />
      <div className="card-body d-flex flex-column">
        <h5 className="card-title text-truncate">{product.title}</h5>
        <p className="card-text text-muted small" style={{ height: '3rem', overflow: 'hidden' }}>
          {product.description}
        </p>
        <div className="mt-auto">
          <p className="fw-bold mb-2">${product.price}</p>
          <Link href={`/products/${product._id}`} className="btn btn-primary w-100">
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
