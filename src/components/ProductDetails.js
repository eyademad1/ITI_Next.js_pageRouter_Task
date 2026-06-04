import Link from 'next/link';
import { useSession } from "next-auth/react";

const ProductDetails = ({ product }) => {
  const { data: session } = useSession();

  return (
    <div className="container my-5">
      <div className="row"> 
        <div className="col-md-6 text-center">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="img-fluid rounded shadow-sm mb-4"
            style={{ maxHeight: '400px', objectFit: 'contain' }}
          />
        </div>
        <div className="col-md-6">
          <h2 className="fw-bold mb-3">{product.title}</h2>
          <p className="text-muted mb-4">{product.description}</p>
          <h3 className="text-primary fw-bold mb-4">${product.price}</h3>

          <div className="mb-4">
            <h5 className="fw-bold">Details:</h5>
            <ul className="list-group list-group-flush">
              <li className="list-group-item ps-0"><strong>Category:</strong> {product.category}</li>
              <li className="list-group-item ps-0"><strong>Brand:</strong> {product.brand}</li>
              <li className="list-group-item ps-0"><strong>Stock:</strong> {product.stock} units</li>
            </ul>
          </div>

          <Link href="/products" className="btn btn-outline-secondary me-3">
            Back to Products
          </Link>
          
          {session && (
            <>
              <Link href={`/products/edit/${product._id}`} className="btn btn-warning me-3">
                Edit Product
              </Link>
              <button 
                className="btn btn-danger"
                onClick={async () => {
                  if (confirm('Are you sure you want to delete this product?')) {
                    const res = await fetch(`/api/products/${product._id}`, { method: 'DELETE' });
                    if (res.ok) {
                      window.location.href = '/products';
                    } else {
                      alert('Failed to delete product');
                    }
                  }
                }}
              >
                Delete Product
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
