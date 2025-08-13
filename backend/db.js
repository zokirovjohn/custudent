const mysql = require('mysql2');

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',       // XAMPP MySQL default user
  password: 'Jamshid003!',       // agar parol qo‘ymagan bo‘lsang bo‘sh qoldir
  database: 'univeractive'
});

db.connect(err => {
  if (err) {
    console.error('MySQL ulanish xatosi:', err);
  } else {
    console.log('MySQL ulanish muvaffaqiyatli!');
  }
});

module.exports = db;
