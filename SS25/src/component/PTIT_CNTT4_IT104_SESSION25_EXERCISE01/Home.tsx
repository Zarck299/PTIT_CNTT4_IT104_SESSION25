import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div>
      <h1>Đây là trang Home</h1>
      <p>React Router Demo</p>
      <nav>
        <Link to="/contact">Đi tới Contact</Link>
      </nav>
    </div>
  );
}
