const noteInput = document.getElementById("noteInput");
const saveButton = document.getElementById("saveButton");
const notesList = document.getElementById("notesList");
const message = document.getElementById("message");
const noteCount = document.getElementById("noteCount");
const charCount = document.getElementById("charCount");

noteInput.addEventListener("input", () => {
    charCount.textContent = `${noteInput.value.length} / 5000`;
});

function showMessage(text, type) {
    message.textContent = text;
    message.className = `message ${type}`;
}

function formatDate(dateString) {
    const date = new Date(dateString.replace(" ", "T"));
    if (Number.isNaN(date.getTime())) return dateString;
    return date.toLocaleString();
}

function renderNotes(notes) {
    notesList.replaceChildren();
    noteCount.textContent = notes.length;

    if (notes.length === 0) {
        const empty = document.createElement("p");
        empty.className = "empty-state";
        empty.textContent = "No notes yet. Write your first note above!";
        notesList.appendChild(empty);
        return;
    }

    notes.forEach((note) => {
        const card = document.createElement("article");
        card.className = "note-card";

        const content = document.createElement("p");
        content.className = "note-content";
        content.textContent = note.content;

        const meta = document.createElement("div");
        meta.className = "note-meta";

        const date = document.createElement("span");
        date.className = "note-date";
        date.textContent = formatDate(note.created_at);

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-button";
        deleteButton.type = "button";
        deleteButton.textContent = "Delete";
        deleteButton.addEventListener("click", () => deleteNote(note.id));

        meta.append(date, deleteButton);
        card.append(content, meta);
        notesList.appendChild(card);
    });
}

async function loadNotes() {
    try {
        const response = await fetch("/api/notes");
        if (!response.ok) throw new Error("Could not load notes.");
        const notes = await response.json();
        renderNotes(notes);
    } catch (error) {
        notesList.textContent = "Unable to load notes. Please refresh the page.";
        showMessage(error.message, "error");
    }
}

async function saveNote() {
    const content = noteInput.value.trim();
    if (!content) {
        showMessage("Please write something before saving.", "error");
        noteInput.focus();
        return;
    }

    saveButton.disabled = true;
    saveButton.textContent = "Saving...";
    try {
        const response = await fetch("/api/notes", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ content })
        });
        const result = await response.json();
        if (!response.ok) throw new Error(result.error || "Could not save note.");

        noteInput.value = "";
        charCount.textContent = "0 / 5000";
        showMessage("Your note was saved successfully!", "success");
        await loadNotes();
    } catch (error) {
        showMessage(error.message, "error");
    } finally {
        saveButton.disabled = false;
        saveButton.textContent = "＋ Save Note";
    }
}

async function deleteNote(id) {
    if (!window.confirm("Are you sure you want to delete this note?")) return;

    try {
        const response = await fetch(`/api/notes/${id}`, { method: "DELETE" });
        const result = await response.json();
        if (!response.ok) throw new Error(result.error || "Could not delete note.");
        showMessage("Note deleted.", "success");
        await loadNotes();
    } catch (error) {
        showMessage(error.message, "error");
    }
}

saveButton.addEventListener("click", saveNote);
loadNotes();
