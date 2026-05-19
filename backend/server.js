const express = require('express');
const mysql = require('mysql');
const cors = require('cors');


const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "PSSMS"
});

db.connect(err => {
  if (err) {
    console.log("Database error:", err);
  } else {
    console.log("MySQL Connected ✅");
  }
});

app.post("/signup", (req, res) => {
  const { username, password } = req.body;

  const sql = "INSERT INTO Users (username, password) VALUES (?, ?)";

  db.query(sql, [username, password], (err) => {
    if (err) return res.send(err);
    res.send("User Registered   ✅");
  });
});

app.post("/login", (req, res) => {
  const { username, password } = req.body;

  const sql = "SELECT * FROM Users WHERE username=? AND password=?";

  db.query(sql, [username, password], (err, result) => {
    if (err) return res.send(err);

    if (result.length > 0) {
      res.send({ message: "Login Success ✅" });
    } else {
      res.send({ message: "Invalid credentials ❌" });
    }
  });
});


// CREATE
app.post('/car', (req, res) => {
  db.query("INSERT INTO Car SET ?", req.body, (err, result) => {
    if (err) return res.send(err);
    res.send("Saved ✅");
  });
});


// READ
app.get('/cars', (req, res) => {
  db.query("SELECT * FROM Car", (err, result) => {
    if (err) return res.send(err);
    res.send(result);
  });
});


// UPDATE
app.put('/car/:id', (req, res) => {
  const id = req.params.id;
  const { DriverName, PhoneNumber } = req.body;

  db.query(
    "UPDATE Car SET DriverName=?, PhoneNumber=? WHERE PlateNumber=?",
    [DriverName, PhoneNumber, id],
    (err, result) => {
      if (err) return res.send(err);
      res.send("Updated ✅");
    }
  );
});


// DELETE
app.delete('/car/:id', (req, res) => {
  const id = req.params.id;

  db.query(
    "DELETE FROM Car WHERE PlateNumber=?",
    [id],
    (err, result) => {
      if (err) return res.send(err);
      res.send("Deleted ✅");
    }
  );
});

app.post("/record", (req, res) => {
  const { EntryTime, ExitTime, Duration, PlateNumber, SlotNumber } = req.body;

  const sql = `
    INSERT INTO ParkingRecord 
    (EntryTime, ExitTime, Duration, PlateNumber, SlotNumber)
    VALUES (?, ?, ?, ?, ?)
  `;

  db.query(sql, [EntryTime, ExitTime, Duration, PlateNumber, SlotNumber], (err) => {
    if (err) return res.send(err);
    res.send("Saved Record ✅");
  });
});


app.put("/record/:id", (req, res) => {
  const { EntryTime, ExitTime, Duration } = req.body;

  const sql = `
    UPDATE ParkingRecord 
    SET EntryTime=?, ExitTime=?, Duration=? 
    WHERE RecordID=?
  `;

  db.query(sql, [EntryTime, ExitTime, Duration, req.params.id], (err) => {
    if (err) return res.send(err);
    res.send("Updated ✅");
  });
});

app.get("/records", (req, res) => {
  db.query("SELECT * FROM ParkingRecord", (err, result) => {
    if (err) return res.send(err);
    res.send(result);
  });
});

app.delete("/record/:id", (req, res) => {
  db.query(
    "DELETE FROM ParkingRecord WHERE RecordID=?",
    [req.params.id],
    (err) => {
      if (err) return res.send(err);
      res.send("Deleted ✅");
    }
  );
});

app.post("/slot", (req, res) => {
  const { SlotNumber, SlotStatus } = req.body;

  const sql = "INSERT INTO ParkingSlot VALUES (?, ?)";
  db.query(sql, [SlotNumber, SlotStatus], (err) => {
    if (err) return res.send(err);
    res.send("Slot Saved ✅");
  });
});


app.get("/slots", (req, res) => {
  db.query("SELECT * FROM ParkingSlot", (err, result) => {
    if (err) return res.send(err);
    res.send(result);
  });
});

app.put("/slot/:id", (req, res) => {
  const { SlotStatus } = req.body;

  const sql = "UPDATE ParkingSlot SET SlotStatus=? WHERE SlotNumber=?";
  db.query(sql, [SlotStatus, req.params.id], (err) => {
    if (err) return res.send(err);
    res.send("Updated ✅");
  });
});

app.delete("/slot/:id", (req, res) => {
  db.query(
    "DELETE FROM ParkingSlot WHERE SlotNumber=?",
    [req.params.id],
    (err) => {
      if (err) return res.send(err);
      res.send("Deleted ✅");
    }
  );
});

app.post("/payment", (req, res) => {
  const { AmountPaid, PaymentDate, RecordID } = req.body;

  const sql = `
    INSERT INTO Payment (AmountPaid, PaymentDate, RecordID)
    VALUES (?, ?, ?)
  `;

  db.query(sql, [AmountPaid, PaymentDate, RecordID], (err) => {
    if (err) return res.send(err);
    res.send("Payment Saved ");
  });
});

app.get("/payments", (req, res) => {
  db.query("SELECT * FROM Payment", (err, result) => {
    if (err) return res.send(err);
    res.send(result);
  });
});

app.put("/payment/:id", (req, res) => {
  const { AmountPaid, PaymentDate } = req.body;

  const sql = `
    UPDATE Payment 
    SET AmountPaid=?, PaymentDate=? 
    WHERE PaymentID=?
  `;

  db.query(sql, [AmountPaid, PaymentDate, req.params.id], (err) => {
    if (err) return res.send(err);
    res.send("Updated ✅");
  });
});

app.delete("/payment/:id", (req, res) => {
  db.query(
    "DELETE FROM Payment WHERE PaymentID=?",
    [req.params.id],
    (err) => {
      if (err) return res.send(err);
      res.send("Deleted ✅");
    }
  );
});


app.get("/report", (req, res) => {

  const report = {};

  db.query("SELECT SUM(AmountPaid) AS total FROM Payment", (err, result1) => {
    if (err) return res.send(err);

    report.totalMoney = result1[0].total || 0;

    db.query("SELECT COUNT(*) AS cars FROM Car", (err, result2) => {
      if (err) return res.send(err);

      report.totalCars = result2[0].cars;

      db.query("SELECT COUNT(*) AS records FROM ParkingRecord", (err, result3) => {
        if (err) return res.send(err);

        report.totalRecords = result3[0].records;

        res.send(report);
      });
    });
  });

});

app.listen(3001, () => console.log("Server running on port 3001 "));