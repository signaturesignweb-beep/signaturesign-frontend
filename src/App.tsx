import { useEffect } from "react";
import { SiteDataProvider } from "./context";
import { Footer, Header, WhatsAppFloat, useRoute } from "./ui";
import { About, Contact, Home, Machinery, Services, Works } from "./pages";
import { Admin } from "./Admin";

export default function App() {
  const { page, section } = useRoute();
  useEffect(() => {
    document.title =
      page === "admin"
        ? "Admin | Signature Sign"
        : "Signature Sign | Sign Board & Printing Solution, Chemmad";
    if (page !== "services") window.scrollTo({ top: 0 });
  }, [page]);
  const view =
    page === "admin" ? <Admin /> :
    page === "about" ? <About /> :
    page === "services" ? <Services section={section} /> :
    page === "works" ? <Works /> :
    page === "machinery" ? <Machinery /> :
    page === "contact" ? <Contact /> : <Home />;
  return (
    <SiteDataProvider>
      <Header page={page} />
      <main key={page} className="page-in">{view}</main>
      <Footer />
      {page !== "admin" && <WhatsAppFloat />}
    </SiteDataProvider>
  );
}
