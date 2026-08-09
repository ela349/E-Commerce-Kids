import { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";

import Add from "./pages/Add";
import List from "./pages/List";
import Orders from "./pages/Orders";
import Login from "./components/Login";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export const backendUrl = import.meta.env.VITE_BACKEND_URL;

function App() {

  const [token, setToken] = useState(localStorage.getItem("token") || "");

  return (
    <div>
      <ToastContainer />
      {token === "" ? (

        <Login
          setToken={setToken}
          backendUrl={backendUrl}
        />

      ) : (

        <>
          <Navbar setToken={setToken} />

          <div style={{ display: "flex" }}>
            <Sidebar />

            <div style={{ flex: 1, padding: "20px" }}>
              <Routes>
                <Route path="/add" element={<Add token={token} />} />
                <Route path="/list" element={<List token={token} />} />
                <Route path="/orders" element={<Orders token={token} />} />
              </Routes>
            </div>
          </div>
        </>

      )}

    </div>
  );
}

export default App;