import { useState, useEffect } from "react";
import axios from "axios";

export default function Payment() {

  const [amount, setAmount] = useState("");
  const [date, setDate] = useState("");
  const [record, setRecord] = useState("");

  const [payments, setPayments] = useState([]);
  const [editId, setEditId] = useState(null);

  const load = () => {
    axios.get("http://localhost:3001/payments")
      .then(res => setPayments(res.data));
  };

  useEffect(() => {
    load();
  }, []);

  const save = () => {

    if (editId) {
      axios.put(`http://localhost:3001/payment/${editId}`, {
        AmountPaid: amount,
        PaymentDate: date
      }).then(() => {
        setEditId(null);
        load();
      });

    } else {
      axios.post("http://localhost:3001/payment", {
        AmountPaid: amount,
        PaymentDate: date,
        RecordID: record
      }).then(() => load());
    }

    setAmount("");
    setDate("");
    setRecord("");
  };

  const del = (id) => {
    axios.delete(`http://localhost:3001/payment/${id}`)
      .then(() => load());
  };

  const edit = (p) => {
    setAmount(p.AmountPaid);
    setDate(p.PaymentDate);
    setEditId(p.PaymentID);
  };

  return (
    <div className="p-6">

      <h2 className="text-xl font-bold mb-4">Payment</h2>

      {/* FORM */}
      <input
        placeholder="Amount"
        value={amount}
        onChange={e => setAmount(e.target.value)}
        className="border p-2 m-1"
      />

      <input
        placeholder="Date"
        value={date}
        onChange={e => setDate(e.target.value)}
        className="border p-2 m-1"
      />

      <input
        placeholder="Record ID"
        value={record}
        onChange={e => setRecord(e.target.value)}
        className="border p-2 m-1"
      />

      <button onClick={save} className="bg-blue-500 text-white p-2">
        {editId ? "Update" : "Save"}
      </button>

      {/* TABLE */}
      <table className="w-full mt-4 border">
        <thead className="bg-gray-200">
          <tr>
            <th>ID</th>
            <th>Amount</th>
            <th>Date</th>
            <th>Record</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {payments.map(p => (
            <tr key={p.PaymentID} className="text-center border">
              <td>{p.PaymentID}</td>
              <td>{p.AmountPaid}</td>
              <td>{p.PaymentDate}</td>
              <td>{p.RecordID}</td>
              <td>
                <button onClick={() => edit(p)} className="bg-yellow-400 px-2">Edit</button>
                <button onClick={() => del(p.PaymentID)} className="bg-red-500 text-white px-2">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}