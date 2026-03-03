import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import MyPageA from "./pages/MyPageA";
import MyPageB from "./pages/MyPageB";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/mypagea" element={<MyPageA />} />
      <Route path="/mypageb" element={<MyPageB />} />
    </Routes>
  );
}

export default App;