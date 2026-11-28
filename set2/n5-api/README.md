# N5 Students REST API

Start: `node server.js` (port 8001)

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/students` | Return all students |
| GET | `/api/students/:id` | Return one student |
| POST | `/api/students` | Add a student; JSON body requires `name` and `course` |
| PUT | `/api/students/:id` | Update a student |
| DELETE | `/api/students/:id` | Delete a student |

Example POST/PUT JSON body:
`{"name":"Sam Lee","course":"BSIT"}`
