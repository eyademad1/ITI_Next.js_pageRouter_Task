import Link from 'next/link';

export default function Home() {
  return (
    <div className="container vh-100 d-flex flex-column justify-content-center align-items-center">
      <div className="text-center">
        <h1 className="fw-bold mb-4">Welcome to our Store</h1>
        <Link href="/products" className="btn btn-primary px-5">
          Go to Products
        </Link>
      </div>
    </div>
  );
}
