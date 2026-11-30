const express = require('express');
const app = express();
const port = 8282;

const htmlContent=`
    <!DOCTYPE html>
    <html>
    <head>
      <title>My Profile</title>
      <style>
        * {
          box-sizing: border-box;
        }

        body {
          margin: 0;
          font-family: Arial, sans-serif;
          background: #f1f5f9;
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 100vh;
        }

        .card {
          width: 320px;
          padding: 30px;
          background: white;
          border-radius: 14px;
          text-align: center;
          box-shadow: 0 5px 20px rgba(0, 0, 0, 0.08);
        }

        .avatar {
          width: 75px;
          height: 75px;
          margin: 0 auto 15px;
          border-radius: 50%;
          background: #0ea371;
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 28px;
          font-weight: bold;
        }

        h2 {
          margin: 10px 0;
          color: #1e293b;
        }

        .designation {
          color: #0ea371;
          font-weight: 600;
          margin-bottom: 20px;
        }

        .details {
          padding: 12px;
          margin-top: 10px;
          background: #f8fafc;
          border-radius: 8px;
          color: #475569;
        }
      </style>
    </head>
    <body>
      <div class="card">
        <div class="avatar">P</div>
        <h2>Parbhat Dhanuk from dhangadhi</h2>
        <div class="designation">Software Engineer</div>
        <div class="details">Age: 30 Years</div>
      </div>
    </body>
    </html>
  `

app.get('/', (req, res) => {
  res.send(htmlContent);
});


app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});