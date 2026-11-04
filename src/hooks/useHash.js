import { useEffect, useState } from "react";

const getPage = () => window.location.hash.replace("#", "") || "home";

// Tiny hash router: returns the current page name and re-renders on change.
export default function useHash() {
  const [page, setPage] = useState(getPage);

  useEffect(() => {
    const onChange = () => {
      setPage(getPage());
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);

  return page;
}
