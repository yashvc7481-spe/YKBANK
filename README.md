# YKBANK System Mini Project

This project includes a modern **Web-based Banking System** (live in the preview) and a **Standalone Python Desktop App** (available as `bank_system.py`).

## 1. Web Application (Live Preview)
The web application is built with:
- **React 19 & TypeScript**: For robust frontend logic.
- **Tailwind CSS**: For a modern, "Apple-style" clean UI.
- **Framer Motion**: For smooth transitions and interactive feedback.
- **Lucide Icons**: For clean, professional iconography.

### Features:
- **Account Registration**: Create an account with a name and initial balance.
- **Secure Login**: Access your account using your generated Account Number.
- **Real-time Transactions**: Deposit and withdraw money with balance validation.
- **Persistent Data**: Uses Browser LocalStorage to remember your accounts.
- **Transaction History**: Tracks all your recent activities.

---

## 2. Python Desktop Application
The file `bank_system.py` contains a complete desktop version of the bank system.

### Features:
- **Tkinter GUI**: A clean, attractive desktop interface.
- **JSON Persistence**: Saves account data to `accounts_data.json` automatically.
- **OOP Structure**: Uses a `BankAccount` class for modular logic.
- **Validation**: Error popups for invalid inputs or insufficient balance.

### How to Run the Python App:
1. Ensure you have Python installed.
2. Open your terminal or command prompt.
3. Navigate to the project folder.
4. Run the command:
   ```bash
   python bank_system.py
   ```

---

## 3. How to Package (ZIP) the Project
To share this project as a ZIP file:
1. Select the following files/folders:
   - `bank_system.py` (Desktop app source)
   - `README.md` (Instructions)
   - `src/` (Web app source code)
   - `package.json` (Dependencies)
2. **Right-click** on the selected files.
3. Choose **"Compress to ZIP file"** (on Windows) or **"Compress"** (on macOS).
4. Rename the resulting file to `Bank_Account_System_Project.zip`.

---

## 4. Folder Structure
```text
/
├── bank_system.py        # Complete Python Source Code
├── README.md             # Project Instructions
├── package.json          # Web App Dependencies
├── metadata.json         # Project Metadata
├── src/
│   ├── App.tsx           # Main Web UI
│   ├── main.tsx          # Entry Point
│   └── lib/
│       └── bank.ts       # Banking Logic (TypeScript OOP)
└── index.html            # Web Entry
```
