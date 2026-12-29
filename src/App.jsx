import "./App.css";
import Home from "./pages/Home";
import Checkout from "./pages/Checkout";
import {Route, Routes } from "react-router";

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/checkout" element={<Checkout/>}/>
      </Routes>
    </>
  );
};

export default App;
