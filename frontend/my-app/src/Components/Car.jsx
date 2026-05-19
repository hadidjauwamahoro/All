import { useState, useEffect } from "react";
import axios from "axios";

export default function Car() {

  const [plate, setPlate] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [cars, setCars] = useState([]);
  const [editId, setEditId] = useState(null);

  // LOAD DATA
  const loadCars = () => {
    axios.get("http://localhost:3001/cars")
      .then(res => setCars(res.data))
      .catch(err => console.log(err));
  };

  useEffect(() => {
    loadCars();
  }, []);

  // SAVE OR UPDATE
  const save = () => {

    if (editId) {
      // UPDATE
      axios.put(`http://localhost:3001/car/${editId}`, {
        DriverName: name,
        PhoneNumber: phone
      }).then(() => {
        alert("Updated ✅");
        setEditId(null);
        loadCars();
      });

    } else {
      // CREATE
      axios.post("http://localhost:3001/car", {
        PlateNumber: plate,
        DriverName: name,
        PhoneNumber: phone
      }).then(() => {
        alert("Saved ✅");
        loadCars();
      });
    }

    // CLEAR FORM
    setPlate("");
    setName("");
    setPhone("");
  };

  // DELETE
  const deleteCar = (id) => {
    axios.delete(`http://localhost:3001/car/${id}`)
      .then(() => loadCars());
  };

  // EDIT (FILL FORM)
  const editCar = (car) => {
    setPlate(car.PlateNumber);
    setName(car.DriverName);
    setPhone(car.PhoneNumber);
    setEditId(car.PlateNumber);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center pt-10">

      <div className="w-full max-w-3xl bg-white p-6 shadow rounded">

        <h2 className="text-2xl font-bold text-center text-orange-600 mb-6">
          🚗 Car Management System
        </h2>

        {/* FORM */}
        <div className="grid grid-cols-3 gap-3 mb-4">

          <input
            value={plate}
            placeholder="Plate"
            onChange={e => setPlate(e.target.value)}
            className="border p-2 rounded"
            disabled={editId}   // 👈 prevent editing plate
          />

          <input
            value={name}
            placeholder="Name"
            onChange={e => setName(e.target.value)}
            className="border p-2 rounded"
          />

          <input
            value={phone}
            placeholder="Phone"
            onChange={e => setPhone(e.target.value)}
            className="border p-2 rounded"
          />

        </div>

        <button
          onClick={save}
          className={`w-full text-white p-2 rounded mb-6 ${
            editId ? "bg-green-500" : "bg-orange-500"
          }`}
        >
          {editId ? "Update Car" : "Save Car"}
        </button>

        {/* TABLE */}
        <table className="w-full border">
          <thead className="bg-orange-500 text-white">
            <tr>
              <th className="p-2">Plate</th>
              <th className="p-2">Name</th>
              <th className="p-2">Phone</th>
              <th className="p-2">Action</th>
            </tr>
          </thead>

          <tbody>
            {cars.map(car => (
              <tr key={car.PlateNumber} className="text-center border-t">

                <td>{car.PlateNumber}</td>
                <td>{car.DriverName}</td>
                <td>{car.PhoneNumber}</td>

                <td className="space-x-2">

                  <button
                    onClick={() => editCar(car)}
                    className="bg-yellow-400 px-2 py-1 rounded"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => deleteCar(car.PlateNumber)}
                    className="bg-red-500 text-white px-2 py-1 rounded"
                  >
                    Delete
                  </button>

                </td>

              </tr>
            ))}
          </tbody>
        </table>

      </div>
    </div>
  );
}