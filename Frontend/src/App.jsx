import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import SignupPage from "./pages/signupPage/SignupPage";
import SigninPage from "./pages/signinPage/SigninPage"
import "./App.css";
import ProductPage from "./pages/productsPage/ProductPage";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<SignupPage />} />
        <Route path="/login" element={<SigninPage />} />
        <Route path="/products" element={<ProductPage />} />
      </Routes>
    </Router>
  );
}

export default App;
