

import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Signup from "./Components/Signup.jsx";
import Login from "./Components/Login.jsx";

import Car from "./Components/Car.jsx";
import ParkingSlot from "./Components/ParkingSlot.jsx";
import ParkingRecord from "./Components/ParkingRecord.jsx";
import Payment from "./Components/Payment.jsx";
import Report from "./Components/Report.jsx";

function App() {
  return (
    <BrowserRouter>
      
      {/* NAVBAR */}
      <nav className="bg-blue-600 text-white shadow-md">
        <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
          
          {/* Logo */}
          <h1 className="text-xxl font-bold">PSSMS</h1>

          {/* Links */}
          <div className="flex gap-6">
            <Link to="/" className="hover:underline">Car</Link>
            <Link to="/slot" className="hover:underline">Slot</Link>
            <Link to="/record" className="hover:underline">Record</Link>
            <Link to="/payment" className="hover:underline">Payment</Link>
            <Link to="/report" className="hover:underline">Report</Link>
            <Link to="/signup">Signup</Link>
            <Link to="/login">Login</Link>
          </div>

        </div>
      </nav>

      {/* PAGES */}
      <Routes>
        <Route path="/" element={<Car />} />
        <Route path="/slot" element={<ParkingSlot />} />
        <Route path="/record" element={<ParkingRecord />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/report" element={<Report />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
      </Routes>

    </BrowserRouter>
  );
}

export default App;