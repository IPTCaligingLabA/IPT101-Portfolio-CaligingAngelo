const http = require("http");

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  res.end(`
    <h1>Angelo Caliging</h1>
    <h3>BSIT - Course &amp; Section</h3>
    <p>Im currently studing the list below :)</p>
    <hr>
    <ul>
      <li>JavaScript</li>
      <li>Node.js</li>
      <li>Next.js</li>
      <li>Java / OOP</li>
    </ul>
  `);
});

server.listen(4000, () => {
  console.log("Personal Info Server running at http://localhost:4000");
});