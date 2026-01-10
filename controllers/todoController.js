import pool from "../db.js";

// GET all todos (user-specific)
export const getTodos = async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM todos WHERE user_id = $1 ORDER BY id DESC",
      [req.userId]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json(err);
  }
};

// ADD todo
export const addTodo = async (req, res) => {
  const { title } = req.body;

  try {
    await pool.query(
      "INSERT INTO todos (title, user_id) VALUES ($1, $2)",
      [title, req.userId]
    );
    res.json({ message: "Todo added" });
  } catch (err) {
    res.status(500).json(err);
  }
};

// UPDATE todo (title / completed)
export const updateTodo = async (req, res) => {
  const { id } = req.params;
  const { title, completed } = req.body;

  try {
    await pool.query(
      `
      UPDATE todos
      SET
        title = COALESCE($1, title),
        completed = COALESCE($2, completed)
      WHERE id = $3 AND user_id = $4
      `,
      [title, completed, id, req.userId]
    );

    res.json({ message: "Todo updated" });
  } catch (err) {
    res.status(500).json(err);
  }
};


// DELETE todo
export const deleteTodo = async (req, res) => {
  const { id } = req.params;

  try {
    await pool.query(
      "DELETE FROM todos WHERE id = $1 AND user_id = $2",
      [id, req.userId]
    );
    res.json({ message: "Todo deleted" });
  } catch (err) {
    res.status(500).json(err);
  }
};
