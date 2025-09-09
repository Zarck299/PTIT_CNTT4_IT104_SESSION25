import { BrowserRouter, Routes, Route, Link, useLocation } from "react-router-dom";
import HomePage from "./HomePage";
import NotFound from "./NotFound";

function CustomLinkComponent() {
  const location = useLocation();
  const isHome = location.pathname === "/home-page";

  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h1 className="text-xl font-bold mb-4">Custom Link Component</h1>
      {isHome ? (
        <Link to="/home-page" className="text-blue-600 underline">
          Go to Home Page
        </Link>
      ) : (
        <Link to="/not-found" className="text-red-600 underline">
          Invalid path → NotFound
        </Link>
      )}
    </div>
  );
}

export default function CustomLink() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<CustomLinkComponent />} />
        <Route path="/home-page" element={<HomePage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
