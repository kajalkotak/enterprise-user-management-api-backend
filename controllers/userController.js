// userController.js

const pool = require("../db/db");

exports.getUsers = async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM users");
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).send("Database error");
  }
};

// create user(insert data)

exports.createUser = async (req, res) => {
  try {
    const { name, email, age, city } = req.body;

    const result = await pool.query(
      "INSERT INTO users (name,email,age,city) VALUES ($1,$2,$3,$4) RETURNING *",
      [name, email, age, city],
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).send("Error adding user");
  }
};

// update data

exports.updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, age, city } = req.body;

    const result = await pool.query(
      "UPDATE users SET name=$1, email=$2, age=$3, city=$4 WHERE id=$5 RETURNING *",
      [name, email, age, city, id],
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).send("Error updating user");
  }
};

// delete user

exports.deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query("DELETE FROM users WHERE id=$1", [id]);
    res.send("user delete successfully");
  } catch (err) {
    console.error(err);
    res.status(500).send("Error deleting user");
  }
};
