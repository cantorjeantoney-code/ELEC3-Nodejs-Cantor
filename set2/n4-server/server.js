
const http = require("http");

const PORT = 8000;

const server = http.createServer((req, res) => {

    if (req.url === "/") {
        res.writeHead(200, {
            "Content-Type": "text/html; charset=utf-8"
        });

        res.end(`
            <h1>Welcome to My Home Page!</h1>
            <h2>Name: Jean Toney Cantor</h2>
            <h2>Section: ELEC 3</h2>
        `);

    } else if (req.url === "/about") {
        res.writeHead(200, {
            "Content-Type": "text/html; charset=utf-8"
        });

        res.end(`
            <h1>About Me</h1>
            <p>Hello! My name is Jean Toney Cantor.</p>
            <p>I am an ELEC 3 student learning Node.js programming.</p>
        `);

    } else if (req.url === "/contact") {
        res.writeHead(200, {
            "Content-Type": "text/html; charset=utf-8"
        });

        res.end(`
            <h1>Contact Me</h1>
            <p>Thank you for visiting my website!</p>
            <p>Section: ELEC 3</p>
        `);

    } else {
        res.writeHead(404, {
            "Content-Type": "text/plain; charset=utf-8"
        });

        res.end("Page not found");
    }

});

server.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
