import { Routes, Route } from "react-router-dom"
import ListProduct from "./components/ListProduct"
import ProductDetail from "./components/ProductDetail"

function App() {
  return (
    <>
      <Routes>
        <Route path="/list-product" element={<ListProduct />}/>
        <Route path="/list-product/:id" element={<ProductDetail />}/>
      </Routes>
    </>
  )
}

export default App
