import "bootstrap/dist/css/bootstrap.min.css";
// import "@/styles/globals.css";
import Navbar from "@/components/Navbar";
import { SessionProvider } from "next-auth/react";

export default function App({ Component, pageProps: { session, ...pageProps } }) {
  
  if (Component.getLayout) {
    return (
      <SessionProvider session={session}>
        {Component.getLayout(<Component {...pageProps} />)}
      </SessionProvider>
    );
  }
  
  return (
    <SessionProvider session={session}>
      <Navbar />
      <Component {...pageProps} />
    </SessionProvider>
  );
}
