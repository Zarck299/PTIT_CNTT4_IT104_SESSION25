import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ListUser from "./ListUser";
import UserDetail from "./UserDetail";

export default function PrintList() {
  return (
    <Router>
      <Routes>
        <Route path="/listuser" element={<ListUser />} />
        <Route path="/user/:id" element={<UserDetail />} />
      </Routes>
    </Router>
  );
}
