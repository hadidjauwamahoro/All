import { useEffect, useState } from "react";
import axios from "axios";

export default function Report() {

  const [data, setData] = useState({
    totalMoney: 0,
    totalCars: 0,
    totalRecords: 0
  });

  useEffect(() =>{
    axios.post("http://loclhost:3001/login", {
      username,
      password
    })
  })

  useEffect(() => {
    axios.get("http://localhost:3001/report")
      .then(res => setData(res.data));
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <h1 className="text-3xl font-bold text-center mb-6">
        📊 Dashboard Report
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* TOTAL MONEY */}
        <div className="bg-green-500 text-white p-6 rounded shadow text-center">
          <h2 className="text-xl">Total Money</h2>
          <p className="text-2xl font-bold mt-2">
            {data.totalMoney} RWF
          </p>
        </div>

        {/* TOTAL CARS */}
        <div className="bg-blue-500 text-white p-6 rounded shadow text-center">
          <h2 className="text-xl">Total Cars</h2>
          <p className="text-2xl font-bold mt-2">
            {data.totalCars}
          </p>
        </div>

        {/* TOTAL RECORDS */}
        <div className="bg-purple-500 text-white p-6 rounded shadow text-center">
          <h2 className="text-xl">Total Records</h2>
          <p className="text-2xl font-bold mt-2">
            {data.totalRecords}
          </p>
        </div>

      </div>

    </div>
  );
}