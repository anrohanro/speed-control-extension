# Gemini OCR (Windows hotkey → screenshot → Gemini OCR → clipboard)

This small utility captures a region screenshot on Windows and sends the image to Google Gemini (via the `genai` Python client) to extract text (OCR). The extracted text is automatically copied to the Windows clipboard.

Files added

- `gemini_ocr.ahk` — AutoHotkey script that listens for `Ctrl + Win + S`, triggers the snip UI, saves the clipboard image, and calls the Python backend.
- `gemini_ocr.py` — Python script that sends the image to the Gemini Vision model using the `genai` client and copies returned text to clipboard.
- `requirements.txt` — Python dependencies.

Quick install

1. Install AutoHotkey: https://www.autohotkey.com/
2. Install Python 3.9+ and ensure `python` is on your PATH.
3. From PowerShell, install Python deps:

```powershell
python -m pip install -r requirements.txt
```

4. Set your Gemini API key in an environment variable `GEMINI_API_KEY` (System or User environment variables).

5. Double-click `gemini_ocr.ahk` to run the AutoHotkey script. You can create a shortcut to this file in your Startup folder to run at logon.

Usage

1. Press `Ctrl + Win + S`.
2. Select a rectangular region with the snip tool.
3. Wait briefly; a tray tip will indicate `OCR copied to clipboard.`
4. Paste (`Ctrl + V`) into Notepad.

Notes

- The Python script uses the `genai` client and model `gemini-2.5-flash` by default. You can override the model by setting environment variable `GEMINI_MODEL`.
- If `GEMINI_API_KEY` is set it will be passed to the client; otherwise the `genai` client default credentials behavior is used.
- If you prefer not to use `pyperclip`, the script falls back to the Windows `clip` command.

Troubleshooting

- If the AHK script reports a PowerShell error, confirm `powershell` is in PATH and allowed to access the clipboard.
- If the Python script fails, run it manually to see errors:

```powershell
python .\gemini_ocr.py "C:\Users\<you>\AppData\Local\Temp\gemini_ocr.png"
```

Security

- Keep `GEMINI_API_KEY` secret; do not commit it to source control.

Extensions

- Add an AHK GUI to show the OCR text after capture.
- Run the Python OCR script as a small daemon (HTTP or socket) to reduce latency.
- Add Tesseract fallback for offline OCR.
