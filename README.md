# Quick Note Application

A simple full-stack notes application built with Flask, SQLite, HTML, CSS and JavaScript.

## Requirements
- Python 3.9 or newer
- VS Code
- Internet connection is optional for the app itself; the Google Fonts import needs internet.

## Run in VS Code

1. Extract `QuickNoteApplication.zip`.
2. Open the `QuickNoteApplication` folder in VS Code.
3. Open the VS Code terminal: **Terminal > New Terminal**.
4. Create and activate a virtual environment (recommended).

### Windows PowerShell
```powershell
py -m venv venv
.\venv\Scripts\Activate.ps1
```

If PowerShell blocks activation, use Command Prompt:
```bat
venv\Scripts\activate.bat
```

### macOS / Linux
```bash
python3 -m venv venv
source venv/bin/activate
```

5. Install Flask:
```bash
python -m pip install -r requirements.txt
```

6. Start the application:
```bash
python app.py
```

7. Open this address in your browser:
`http://127.0.0.1:5000`

The `notes.db` SQLite database is created automatically the first time the app starts. Keep the terminal running while you use the application. Press `Ctrl+C` to stop the server.

## Test the application
- Type a note and click **Save Note**.
- Confirm it appears under **Your saved notes**.
- Refresh the page; the note should still be there.
- Delete a note to test the delete feature.

## How it works
- `templates/index.html`: page structure.
- `static/style.css`: page design.
- `static/script.js`: sends requests to the backend using `fetch()`.
- `app.py`: Flask routes and SQLite database operations.
- `notes.db`: stores notes on your computer.
