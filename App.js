import { useEffect } from "react";

function App() {
  useEffect(() => {
    fetch("http://20.207.122.201/evaluation-service/notifications", {
      method: "GET",
      headers: {
        "Authorization": "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJhYXNoaXJ3YWQuaXRAZ21haWwuY29tIiwiZXhwIjoxNzc3ODc4ODg5LCJpYXQiOjE3Nzc4Nzc5ODksImlzcyI6IkFmZm9yZCBNZWRpY2FsIFRlY2hub2xvZ2llcyBQcml2YXRlIExpbWl0ZWQiLCJqdGkiOiI0MDQ1NWUzMi1iNmJlLTRjNDYtYTRjMC0wZWQ3YTQ0NDE1YmMiLCJsb2NhbGUiOiJlbi1JTiIsIm5hbWUiOiJhYXNoaXJ3YWQgbWlzaHJhIiwic3ViIjoiYTRjZDlkOTUtNGQ4OS00N2RhLWE3ZTgtNzViZjNhMzE2ODkzIn0sImVtYWlsIjoiYWFzaGlyd2FkLml0QGdtYWlsLmNvbSIsIm5hbWUiOiJhYXNoaXJ3YWQgbWlzaHJhIiwicm9sbE5vIjoiMTg0MDEiLCJhY2Nlc3NDb2RlIjoidWtzZFdUIiwiY2xpZW50SUQiOiJhNGNkOWQ5NS00ZDg5LTQ3ZGEtYTdlOC03NWJmM2EzMTY4OTMiLCJjbGllbnRTZWNyZXQiOiJtQ1dWWWVTa1NxZ0ZmdVVVIn0.-mNUv6Pu6FIvh7-Xo8D0jaUJzNiNaexXlgz9oFVyp7A"
      }
    })
      .then(res => res.json())
      .then(data => {
        console.log(data);
      })
      .catch(err => console.log(err));
  }, []);

  return <h1>Running ✅</h1>;
}

export default App;