import { Routes, Route } from "react-router-dom"
import { ToastContainer } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"
import HomePage from "./pages/HomePage"
import DealsPage from "./pages/DealsPage"
import BurgersPage from "./pages/BurgersPage"
import PizzaPage from "./pages/PizzaPage"
import LocationsPage from "./pages/LocationsPage"
import Pizza from "app/pizza/page"

function App() {
  return (
    <div className="min-h-screen bg-background">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/deals" element={<DealsPage />} />
        <Route path="/burgers" element={<BurgersPage />} />
        <Route path="/pizza" element={<Pizza />} />
        <Route path="/locations" element={<LocationsPage />} />
      </Routes>

      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </div>
  )
}

export default App
