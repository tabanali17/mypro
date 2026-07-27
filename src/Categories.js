import { Routes, Route } from "react-router-dom";
import MyNavbar from "./MyNavbar";
import Header from "./Header";
import Product from "./Product";
import Categories from "./Categories";

function Home() {
  return (
    <>
      <Header />
      <Product />
    </>
  );
}

function App() {
  return (
    <>
      <MyNavbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/categories" element={<Categories />} />
      </Routes>
    </>
  );
}

export default App;