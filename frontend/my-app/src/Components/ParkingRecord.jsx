import { useState, useEffect } from "react";
import axios from "axios";

export default function ParkingRecord() {

  const [entry, setEntry] = useState("");
  const [exit, setExit] = useState("");
  const [duration, setDuration] = useState("");
  const [plate, setPlate] = useState("");
  const [slot, setSlot] = useState("");

  const [records, setRecords] = useState([]);
  const [editId, setEditId] = useState(null);

  // LOAD
  const load = () => {
    axios.get("http://localhost:3001/records")
      .then(res => setRecords(res.data));
  };

  useEffect(() => {
    load();
  }, []);

  // SAVE / UPDATE
  const save = () => {

    if (editId) {
      axios.put(`http://localhost:3001/record/${editId}`, {
        EntryTime: entry,
        ExitTime: exit,
        Duration: duration
      }).then(() => {
        setEditId(null);
        load();
      });

    } else {
      axios.post("http://localhost:3001/record", {
        EntryTime: entry,
        ExitTime: exit,
        Duration: duration,
        PlateNumber: plate,
        SlotNumber: slot
      }).then(() => load());
    }

    // CLEAR
    setEntry("");
    setExit("");
    setDuration("");
    setPlate("");
    setSlot("");
  };

  // DELETE
  const del = (id) => {
    axios.delete(`http://localhost:3001/record/${id}`)
      .then(() => load());
  };

  // EDIT
  const edit = (r) => {
    setEntry(r.EntryTime);
    setExit(r.ExitTime);
    setDuration(r.Duration);
    setEditId(r.RecordID);
  };

  return (
    <div className="p-6">

      <h2 className="text-xl font-bold mb-4">Parking Record</h2>

      {/* FORM */}
      <div className="grid grid-cols-2 gap-2">

        <input placeholder="Entry Time"
          value={entry}
          onChange={e => setEntry(e.target.value)}
          className="border p-2"/>

        <input placeholder="Exit Time"
          value={exit}
          onChange={e => setExit(e.target.value)}
          className="border p-2"/>

        <input placeholder="Duration"
          value={duration}
          onChange={e => setDuration(e.target.value)}
          className="border p-2"/>

        <input placeholder="Plate"
          value={plate}
          onChange={e => setPlate(e.target.value)}
          className="border p-2"/>

        <input placeholder="Slot"
          value={slot}
          onChange={e => setSlot(e.target.value)}
          className="border p-2"/>

      </div>

      <button onClick={save}
        className="bg-orange-500 text-white p-2 mt-3">
        {editId ? "Update" : "Save"}
      </button>

      {/* TABLE */}
      <table className="w-full mt-5 border">
        <thead className="bg-gray-200">
          <tr>
            <th>ID</th>
            <th>Entry</th>
            <th>Exit</th>
            <th>Duration</th>
            <th>Plate</th>
            <th>Slot</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {records.map(r => (
            <tr key={r.RecordID} className="text-center border">
              <td>{r.RecordID}</td>
              <td>{r.EntryTime}</td>
              <td>{r.ExitTime}</td>
              <td>{r.Duration}</td>
              <td>{r.PlateNumber}</td>
              <td>{r.SlotNumber}</td>
              <td>
                <button onClick={() => edit(r)} className="bg-yellow-400 px-2">Edit</button>
                <button onClick={() => del(r.RecordID)} className="bg-red-500 text-white px-2">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}