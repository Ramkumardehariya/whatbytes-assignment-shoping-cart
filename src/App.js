import { Route, Routes } from "react-router-dom";
import "./App.css";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import ProductDetails from "./pages/ProductDetails";
import Footer from "./components/Footer";
import Header from "./components/Header";
import { useEffect, useState } from "react";

function App() {
  const [search, setSearch] = useState("");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  

  async function fetchData() {
      setLoading(true);
      try {
        const response = await fetch("https://fakestoreapi.com/products");
        const data = await response.json();
        setProducts(data);
      } catch (error) {
        console.log("error in fetching product");
        console.log("Error is: ", error.message);
      }
      setLoading(false);
    }

  useEffect(() => {
    fetchData();
  },[]);
  

  return (
    <div className="wrapper">
      <div>
        <Header search={search} setSearch={setSearch}/>
      </div>
      <Routes>
        <Route path="/" element={<Home
           setSearch={setSearch}
           search={search}
           products={products}
           setProducts={setProducts}
           setLoading={setLoading}
           loading={loading}
        />}/>
        <Route path="/product/:id" element={<ProductDetails products={products} />} />
        <Route path="/cart" element={<Cart/>}/>
      </Routes>
      <div>
        <Footer/>
      </div>
    </div>
  );
}

export default App;
