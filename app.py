from flask import Flask, jsonify, render_template, request
import sqlite3
from pathlib import Path

app = Flask(__name__)
DATABASE = Path(__file__).with_name("notes.db")


def get_db_connection():
    connection = sqlite3.connect(DATABASE)
    connection.row_factory = sqlite3.Row
    return connection


def initialize_database():
    with get_db_connection() as connection:
        connection.execute("""
            CREATE TABLE IF NOT EXISTS notes (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                content TEXT NOT NULL,
                created_at TEXT NOT NULL DEFAULT (datetime('now', 'localtime'))
            )
        """)


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/api/notes", methods=["GET"])
def get_notes():
    with get_db_connection() as connection:
        rows = connection.execute(
            "SELECT id, content, created_at FROM notes ORDER BY id DESC"
        ).fetchall()
    return jsonify([dict(row) for row in rows])


@app.route("/api/notes", methods=["POST"])
def create_note():
    data = request.get_json(silent=True) or {}
    content = data.get("content", "")

    if not isinstance(content, str) or not content.strip():
        return jsonify({"error": "Please enter a note before saving."}), 400

    content = content.strip()
    if len(content) > 5000:
        return jsonify({"error": "A note cannot be longer than 5000 characters."}), 400

    with get_db_connection() as connection:
        cursor = connection.execute(
            "INSERT INTO notes (content) VALUES (?)", (content,)
        )
        row = connection.execute(
            "SELECT id, content, created_at FROM notes WHERE id = ?",
            (cursor.lastrowid,)
        ).fetchone()

    return jsonify(dict(row)), 201


@app.route("/api/notes/<int:note_id>", methods=["DELETE"])
def delete_note(note_id):
    with get_db_connection() as connection:
        cursor = connection.execute("DELETE FROM notes WHERE id = ?", (note_id,))
    if cursor.rowcount == 0:
        return jsonify({"error": "Note not found."}), 404
    return jsonify({"message": "Note deleted successfully."})


if __name__ == "__main__":
    initialize_database()
    app.run(debug=True)
