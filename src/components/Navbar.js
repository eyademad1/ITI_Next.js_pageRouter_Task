import Link from 'next/link';
import { useSession, signIn, signOut } from "next-auth/react";

const Navbar = () => {
  const { data: session } = useSession();

  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary shadow-sm">
      <div className="container">
        <Link href="/" className="navbar-brand fw-bold text-primary">
          Next Products
        </Link>
        <button 
          className="navbar-toggler" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarNav" 
          aria-controls="navbarNav" 
          aria-expanded="false" 
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <Link href="/" className="nav-link">
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link href="/products" className="nav-link">
                Products
              </Link>
            </li>
          </ul>
          
          <div className="d-flex align-items-center gap-3">
            {session ? (
              <>
                <div className="d-flex align-items-center">
                  {session.user.image && (
                    <img 
                      src={session.user.image} 
                      alt={session.user.name} 
                      className="rounded-circle me-2" 
                      width="32" 
                      height="32"
                    />
                  )}
                  <span className="small fw-medium d-none d-sm-inline">
                    {session.user.name}
                  </span>
                </div>
                <button 
                  onClick={() => signOut()} 
                  className="btn btn-outline-danger btn-sm"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <button 
                  onClick={() => signIn('google')} 
                  className="btn btn-outline-primary btn-sm"
                >
                  Sign in with Google
                </button>
                <button 
                  onClick={() => signIn('github')} 
                  className="btn btn-dark btn-sm"
                >
                  Sign in with GitHub
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
