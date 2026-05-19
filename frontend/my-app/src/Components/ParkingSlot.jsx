import { useState, useEffect } from "react";
import axios from "axios";

export default function ParkingSlot() {

  const [number, setNumber] = useState("");
  const [status, setStatus] = useState("");
  const [slots, setSlots] = useState([]);
  const [editId, setEditId] = useState(null);

  const load = () => {
    axios.get("http://localhost:3001/slots")
      .then(res => setSlots(res.data));
  };

  useEffect(() => {
    load();
  }, []);

  const save = () => {

    if (editId) {
      axios.put(`http://localhost:3001/slot/${editId}`, {
        SlotStatus: status
      }).then(() => {
        setEditId(null);
        load();
      });

    } else {
      axios.post("http://localhost:3001/slot", {
        SlotNumber: number,
        SlotStatus: status
      }).then(() => load());
    }

    setNumber("");
    setStatus("");
  };

  const del = (id) => {
    axios.delete(`http://localhost:3001/slot/${id}`)
      .then(() => load());
  };

  const edit = (slot) => {
    setNumber(slot.SlotNumber);
    setStatus(slot.SlotStatus);
    setEditId(slot.SlotNumber);
  };

  return (
    <div className="p-6">

      <h2 className="text-xl font-bold mb-4">Parking Slot</h2>

      
      <input
        placeholder="Slot Number"
        value={number}
        onChange={e => setNumber(e.target.value)}
        className="border p-2 m-1"
      />

      <input
        placeholder="Status"
        value={status}
        onChange={e => setStatus(e.target.value)}
        className="border p-2 m-1"
      />

      <button onClick={save} className="bg-orange-500 text-white p-2">
        {editId ? "Update" : "Save"}
      </button>

      
      <table className="w-full mt-4 border">
        <thead className="bg-gray-200">
          <tr>
            <th>Slot</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {slots.map(s => (
            <tr key={s.SlotNumber} className="text-center border">
              <td>{s.SlotNumber}</td>
              <td>{s.SlotStatus}</td>
              <td>
               <button onClick={() => edit(s)} className="bg-yellow-400 px-2">Edit</button>
                <button onClick={() => del(s.SlotNumber)} className="bg-red-500 text-white px-2">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}