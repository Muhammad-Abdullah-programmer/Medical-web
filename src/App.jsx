import useHash from "./hooks/useHash";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Services from "./pages/Services";
import Doctors from "./pages/Doctors";
import Contact from "./pages/Contact";

const ROUTES = {
  home: Home,
  services: Services,
  doctors: Doctors,
  contact: Contact,
};

export default function App() {
  const page = useHash();
  const Page = ROUTES[page] || Home;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar page={page} />
      <main className="flex-1">
        <Page />
      </main>
      <Footer />
    </div>
  );
}
