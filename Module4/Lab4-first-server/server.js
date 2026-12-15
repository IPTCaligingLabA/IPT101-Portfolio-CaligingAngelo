const http = require("http");

const server = http.createServer((req, res) => {
  if (req.url === "/") {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end("<h1>Home Page</h1><p>Welcome to my Node.js server.</p>");
  } else if (req.url === "/profile") {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(`
      <h1>Profile</h1>
      <p>Full Name: Angelo Caliging</p>
      <p>Year/Section: BSIT - 2nd Year</p>
      <p>Favorite Programming Language: JavaScript</p>
    `);
  } else if (req.url === "/courses") {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(`
      <h1>IT Courses</h1>
      <ul>
        <li>IPT101 - Integrative Programming and Technologies</li>
        <li>JAVA-OOP - Object-Oriented Programming</li>
        <li>Network I - Computer Networks</li>
      </ul>
    `);
  } else {
    res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
    res.end(`
      <h1>404 Not Found</h1>
      <p>The path <strong>${req.url}</strong> does not exist.</p>
    `);
  }
});

server.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});