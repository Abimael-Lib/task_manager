const pool = require("../config/db");
const { get } = require("../routes/taskRoutes");


const getTasks = async (req, res) => {
    try {
        const result = await pool.query("SELECT * FROM  tasks");

        res.json(result.rows);

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Error al obtener tareas "});
    }
    result;
    res.json({ message: "Lista de usuarios"});
}


const createTask = async (req, res) => {
    try {
        const { title } = req.body;

        const result = await pool.query(
            "INSERT INTO tasks (title) VALUES ($1) RETURNING *",
            [title]                
        );

        res.json(result.rows[0]);

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Error al crear tarea "});
    }
};


const getTaskById = async (req, res) => {
    try {
        const { id } = req.params;

        const result = await pool.query(
            "SELECT * FROM tasks WHERE id = $1",
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                error: "Tarea no encontrada"
            });
        }
        
        res.json(result.rows[0]);

    } catch (error) {
        console.error(error);
        res.status(500).json({
            erro: "Error al obtener tarea"
        });
    }
}




module.exports = {
    getTasks,
    createTask,
    getTaskById
};