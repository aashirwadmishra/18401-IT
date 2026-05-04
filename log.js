export async function Log(stack, level, pkg, message) {
  const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJhYXNoaXJ3YWQuaXRAZ21haWwuY29tIiwiZXhwIjoxNzc3ODc3MDEyLCJpYXQiOjE3Nzc4NzYxMTIsImlzcyI6IkFmZm9yZCBNZWRpY2FsIFRlY2hub2xvZ2llcyBQcml2YXRlIExpbWl0ZWQiLCJqdGkiOiJhYmRiMGY2ZS1mODc2LTQ3ZTctOTRlMS04ZDVjZjFmYTdjODEiLCJsb2NhbGUiOiJlbi1JTiIsIm5hbWUiOiJhYXNoaXJ3YWQgbWlzaHJhIiwic3ViIjoiYTRjZDlkOTUtNGQ4OS00N2RhLWE3ZTgtNzViZjNhMzE2ODkzIn0sImVtYWlsIjoiYWFzaGlyd2FkLml0QGdtYWlsLmNvbSIsIm5hbWUiOiJhYXNoaXJ3YWQgbWlzaHJhIiwicm9sbE5vIjoiMTg0MDEiLCJhY2Nlc3NDb2RlIjoidWtzZFdUIiwiY2xpZW50SUQiOiJhNGNkOWQ5NS00ZDg5LTQ3ZGEtYTdlOC03NWJmM2EzMTY4OTMiLCJjbGllbnRTZWNyZXQiOiJtQ1dWWWVTa1NxZ0ZmdVVVIn0.nizFB1sGNIN_aJKUYGa9gZeobJuWIFM4cSY7Wi3XLnI";

  try {
    const res = await fetch("http://20.207.122.201/evaluation-service/logs", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${TOKEN}`
      },
      body: JSON.stringify({
        stack,
        level,
        package: pkg,
        message
      })
    });

    const data = await res.json();
    console.log("Log success:", data);
  } catch (err) {
    console.log("Error:", err);
  }
}