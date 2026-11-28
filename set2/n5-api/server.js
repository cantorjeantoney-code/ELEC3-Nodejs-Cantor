
// Name: JEAN TONEY CANTOR
// Section: IV-BSIT-A
// Activity: N5 - REST-style API
// Date: 11/27/2026

const http = require("http");

let students = [
    { id: 1, name: "Alex Santos", course: "BSIT" },
    { id: 2, name: "Jamie Cruz", course: "BSIT" },
    { id: 3, name: "Taylor Reyes", course: "BSIT" }
];

function send(res, status, data) {
    res.writeHead(status, {
        "Content-Type": "application/json"
    });
    res.end(JSON.stringify(data));
}

function readBody(req) {
    return new Promise((resolve, reject) => {
        let body = "";

        req.on("data", chunk => {
            body += chunk;
        });

        req.on("end", () => {
            try {
                resolve(body ? JSON.parse(body) : {});
            } catch (error) {
                reject(error);
            }
        });

        req.on("error", reject);
    });
}

const server = http.createServer(async (req, res) => {
    const parts = req.url.split("/").filter(Boolean);

    if (parts[0] !== "api" || parts[1] !== "students") {
        return send(res, 404, { message: "Route not found" });
    }

    const id = parts[2] ? Number(parts[2]) : null;

    try {
        // GET all students
        if (req.method === "GET" && id === null) {
            return send(res, 200, students);
        }

        // GET one student
        if (req.method === "GET" && id !== null) {
            const student = students.find(item => item.id === id);

            return student
                ? send(res, 200, student)
                : send(res, 404, { message: "Student not found" });
        }

        // POST new student
        if (req.method === "POST" && id === null) {
            const data = await readBody(req);

            if (!data.name || !data.course) {
                return send(res, 400, {
                    message: "Name and course are required"
                });
            }

            const created = {
                id: Math.max(0, ...students.map(s => s.id)) + 1,
                name: data.name,
                course: data.course
            };

            students.push(created);

            return send(res, 201, created);
        }

        // PUT update student
        if (req.method === "PUT" && id !== null) {
            const index = students.findIndex(item => item.id === id);

            if (index === -1) {
                return send(res, 404, { message: "Student not found" });
            }

            const data = await readBody(req);

            students[index] = {
                ...students[index],
                ...data,
                id: id
            };

            return send(res, 200, students[index]);
        }

        // DELETE student
        if (req.method === "DELETE" && id !== null) {
            const index = students.findIndex(item => item.id === id);

            if (index === -1) {
                return send(res, 404, { message: "Student not found" });
            }

            const removed = students.splice(index, 1)[0];

            return send(res, 200, {
                message: "Student deleted",
                student: removed
            });
        }

        return send(res, 405, { message: "Method not allowed" });

    } catch (error) {
        return send(res, 400, { message: "Invalid JSON body" });
    }
});

server.listen(8001, () => {
    console.log("Students API running at http://localhost:8001");
});
