import Link from 'next/link';

export default function Custom404() {
  return (
    <div className="container d-flex flex-column justify-content-center align-items-center vh-100 text-center">
      <h1 className="fw-bold text-danger">404</h1>
      <h2 className="mb-4">Page Not Found</h2>
      <Link href="/products" className="btn btn-primary px-5">
        Go Back to Products
      </Link>
    </div>
  );
}

Custom404.getLayout = function(page){
    return <>{page}</>
}