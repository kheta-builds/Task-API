require("dotenv").config();

const express = require("express");
const swaggerUi = require("swagger-ui-express");
const swaggerDocument = require("./openapi.json");
const db = require("./config/db");

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// Home route
app.get("/", (req, res) => {
    res.json({
        name: "Task API",
        version: "1.0",
        endpoints: ["/tasks"]
    });
});

// GET all tasks
app.get("/tasks", async (req, res) => {
    try {
        const [rows] = await db.query("SELECT * FROM task");
        res.json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Internal Server Error" });
    }
});

// GET a task by ID
app.get("/tasks/:id", async (req, res) => {
    try {
        const id = req.params.id;

        const [rows] = await db.query(
            "SELECT * FROM task WHERE task_id = ?",
            [id]
        );

        if (rows.length === 0) {
            return res.status(404).json({
                error: `Task ${id} not found`
            });
        }

        res.json(rows[0]);

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Internal Server Error" });
    }
});

// CREATE a new task
app.post("/tasks", async (req, res) => {
    try {
        const { title } = req.body;

        if (!title || title.trim() === "") {
            return res.status(400).json({
                error: "Title is required"
            });
        }

        const [result] = await db.query(
            "INSERT INTO task (title) VALUES (?)",
            [title]
        );

        res.status(201).json({
            id: result.insertId,
            title,
            done: false
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Internal Server Error" });
    }
});

// UPDATE a task
app.put("/tasks/:id", async (req, res) => {
    try {
        const id = req.params.id;
        const { title, completed } = req.body;

        if (title === undefined && done === undefined) {
            return res.status(400).json({
                error: "Nothing to update"
            });
        }

        const [result] = await db.query(
            "UPDATE task SET title = ?, completed = ? WHERE task_id = ?",
            [title, completed, id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                error: `Task ${id} not found`
            });
        }

        const [rows] = await db.query(
            "SELECT * FROM task WHERE task_id = ?",
            [id]
        );

        res.json(rows[0]);

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Internal Server Error" });
    }
});

// DELETE a task
app.delete("/tasks/:id", async (req, res) => {
    try {
        const id = req.params.id;

        const [result] = await db.query(
            "DELETE FROM task WHERE task_id = ?",
            [id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                error: `Task ${id} not found`
            });
        }

        res.status(204).send();

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Internal Server Error" });
    }
});

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});