import tkinter as tk
from tkinter import messagebox, ttk
import json
import os
import random

# --- Backend Logic (OOP) ---
class BankAccount:
    def __init__(self, name, account_number, age, phone, email, balance=0.0):
        self.name = name
        self.account_number = account_number
        self.age = age
        self.phone = phone
        self.email = email
        self.balance = balance
        self.transactions = []

    def deposit(self, amount):
        if amount > 0:
            self.balance += amount
            self.transactions.append(f"Deposited: ${amount:.2f}")
            return True, f"Successfully deposited ${amount:.2f}"
        return False, "Invalid deposit amount."

    def withdraw(self, amount):
        if 0 < amount <= self.balance:
            self.balance -= amount
            self.transactions.append(f"Withdrew: ${amount:.2f}")
            return True, f"Successfully withdrew ${amount:.2f}"
        elif amount > self.balance:
            return False, "Insufficient balance."
        return False, "Invalid withdrawal amount."

    def to_dict(self):
        return {
            "name": self.name,
            "account_number": self.account_number,
            "age": self.age,
            "phone": self.phone,
            "email": self.email,
            "balance": self.balance,
            "transactions": self.transactions
        }

    @staticmethod
    def from_dict(data):
        acc = BankAccount(
            data['name'], 
            data['account_number'], 
            data.get('age', 0), 
            data.get('phone', ''), 
            data.get('email', ''), 
            data['balance']
        )
        acc.transactions = data.get('transactions', [])
        return acc

# --- Data Handling ---
DATA_FILE = "accounts_data.json"

def save_accounts(accounts):
    with open(DATA_FILE, 'w') as f:
        json.dump({acc_num: acc.to_dict() for acc_num, acc in accounts.items()}, f, indent=4)

def load_accounts():
    if not os.path.exists(DATA_FILE):
        return {}
    try:
        with open(DATA_FILE, 'r') as f:
            data = json.load(f)
            return {acc_num: BankAccount.from_dict(acc_data) for acc_num, acc_data in data.items()}
    except:
        return {}

# --- Frontend (GUI) ---
class BankApp:
    def __init__(self, root):
        self.root = root
        self.root.title("Bank Account System")
        self.root.geometry("550x700")
        self.root.configure(bg="#f0f2f5")
        
        self.accounts = load_accounts()
        self.current_account = None

        self.setup_ui()

    def setup_ui(self):
        # Header
        header = tk.Frame(self.root, bg="#1a73e8", height=80)
        header.pack(fill="x")
        tk.Label(header, text="YKBANK SYSTEM", fg="white", bg="#1a73e8", 
                 font=("Helvetica", 18, "bold")).pack(pady=20)

        # Main Container
        self.main_frame = tk.Frame(self.root, bg="#f0f2f5", padx=30, pady=20)
        self.main_frame.pack(fill="both", expand=True)

        self.show_login_screen()

    def clear_screen(self):
        for widget in self.main_frame.winfo_children():
            widget.destroy()

    def show_login_screen(self):
        self.clear_screen()
        
        tk.Label(self.main_frame, text="Welcome Back", font=("Helvetica", 16, "bold"), bg="#f0f2f5").pack(pady=(0, 20))
        
        tk.Label(self.main_frame, text="Account Number:", bg="#f0f2f5").pack(anchor="w")
        self.acc_entry = ttk.Entry(self.main_frame, font=("Helvetica", 12))
        self.acc_entry.pack(fill="x", pady=(0, 20))

        btn_login = tk.Button(self.main_frame, text="Login", bg="#1a73e8", fg="white", 
                              font=("Helvetica", 12, "bold"), command=self.handle_login, height=2)
        btn_login.pack(fill="x", pady=5)

        tk.Label(self.main_frame, text="OR", bg="#f0f2f5", font=("Helvetica", 10)).pack(pady=10)

        btn_create = tk.Button(self.main_frame, text="Create New Account", bg="#34a853", fg="white", 
                               font=("Helvetica", 12, "bold"), command=self.show_create_screen, height=2)
        btn_create.pack(fill="x")

    def show_create_screen(self):
        self.clear_screen()
        
        tk.Label(self.main_frame, text="Create New Account", font=("Helvetica", 16, "bold"), bg="#f0f2f5").pack(pady=(0, 20))
        
        # Name
        tk.Label(self.main_frame, text="Full Name:", bg="#f0f2f5").pack(anchor="w")
        self.name_entry = ttk.Entry(self.main_frame, font=("Helvetica", 12))
        self.name_entry.pack(fill="x", pady=(0, 5))

        # Age
        tk.Label(self.main_frame, text="Age:", bg="#f0f2f5").pack(anchor="w")
        self.age_entry = ttk.Entry(self.main_frame, font=("Helvetica", 12))
        self.age_entry.pack(fill="x", pady=(0, 5))

        # Phone
        tk.Label(self.main_frame, text="Phone Number:", bg="#f0f2f5").pack(anchor="w")
        self.phone_entry = ttk.Entry(self.main_frame, font=("Helvetica", 12))
        self.phone_entry.pack(fill="x", pady=(0, 5))

        # Email
        tk.Label(self.main_frame, text="Email Address:", bg="#f0f2f5").pack(anchor="w")
        self.email_entry = ttk.Entry(self.main_frame, font=("Helvetica", 12))
        self.email_entry.pack(fill="x", pady=(0, 5))

        # Initial Balance
        tk.Label(self.main_frame, text="Initial Balance ($):", bg="#f0f2f5").pack(anchor="w")
        self.bal_entry = ttk.Entry(self.main_frame, font=("Helvetica", 12))
        self.bal_entry.pack(fill="x", pady=(0, 20))

        btn_submit = tk.Button(self.main_frame, text="Register Account", bg="#34a853", fg="white", 
                                font=("Helvetica", 12, "bold"), command=self.handle_create, height=2)
        btn_submit.pack(fill="x", pady=5)

        tk.Button(self.main_frame, text="Back to Login", command=self.show_login_screen, bg="#dcdcdc").pack(pady=10)

    def handle_login(self):
        acc_num = self.acc_entry.get().strip()
        if acc_num in self.accounts:
            self.current_account = self.accounts[acc_num]
            self.show_dashboard()
        else:
            messagebox.showerror("Error", "Account number not found!")

    def handle_create(self):
        name = self.name_entry.get().strip()
        phone = self.phone_entry.get().strip()
        email = self.email_entry.get().strip()
        
        try:
            age = int(self.age_entry.get().strip())
            balance = float(self.bal_entry.get().strip())
            if age <= 0 or balance < 0: raise ValueError
        except ValueError:
            messagebox.showerror("Error", "Please enter valid Age and Initial Balance!")
            return

        if not name or not phone or not email:
            messagebox.showerror("Error", "All fields are required!")
            return

        acc_num = str(random.randint(100000, 999999))
        while acc_num in self.accounts:
            acc_num = str(random.randint(100000, 999999))

        new_acc = BankAccount(name, acc_num, age, phone, email, balance)
        self.accounts[acc_num] = new_acc
        save_accounts(self.accounts)
        
        messagebox.showinfo("Success", f"Account created!\nYour Account Number is: {acc_num}")
        self.show_login_screen()

    def show_dashboard(self):
        self.clear_screen()
        
        acc = self.current_account
        tk.Label(self.main_frame, text=f"Welcome, {acc.name}", font=("Helvetica", 14, "bold"), bg="#f0f2f5").pack(anchor="w")
        tk.Label(self.main_frame, text=f"Acc #: {acc.account_number}", font=("Helvetica", 10), bg="#f0f2f5", fg="#666").pack(anchor="w", pady=(0, 20))

        # Balance Card
        balance_card = tk.Frame(self.main_frame, bg="white", padx=20, pady=20, highlightbackground="#ddd", highlightthickness=1)
        balance_card.pack(fill="x", pady=(0, 20))
        tk.Label(balance_card, text="AVAILABLE BALANCE", font=("Helvetica", 10), bg="white", fg="#888").pack()
        self.lbl_balance = tk.Label(balance_card, text=f"${acc.balance:,.2f}", font=("Helvetica", 24, "bold"), bg="white", fg="#2c3e50")
        self.lbl_balance.pack()

        # Actions
        btn_frame = tk.Frame(self.main_frame, bg="#f0f2f5")
        btn_frame.pack(fill="x")

        tk.Button(btn_frame, text="Deposit", bg="#34a853", fg="white", font=("Helvetica", 10, "bold"),
                  command=lambda: self.show_transaction_dialog("Deposit")).pack(side="left", expand=True, fill="x", padx=5)
        
        tk.Button(btn_frame, text="Withdraw", bg="#ea4335", fg="white", font=("Helvetica", 10, "bold"),
                  command=lambda: self.show_transaction_dialog("Withdraw")).pack(side="left", expand=True, fill="x", padx=5)

        # History
        tk.Label(self.main_frame, text="Recent Transactions", font=("Helvetica", 11, "bold"), bg="#f0f2f5").pack(anchor="w", pady=(20, 10))
        
        self.history_text = tk.Text(self.main_frame, height=8, font=("Helvetica", 10), bg="white", state="disabled")
        self.history_text.pack(fill="x")
        self.update_history_display()

        tk.Button(self.main_frame, text="Logout", command=self.show_login_screen, bg="#dcdcdc").pack(pady=20)

    def show_transaction_dialog(self, type):
        top = tk.Toplevel(self.root)
        top.title(type)
        top.geometry("300x200")
        top.padx = 20
        top.pady = 20

        tk.Label(top, text=f"Enter {type} Amount:").pack(pady=10)
        entry = ttk.Entry(top)
        entry.pack(pady=10)

        def proceed():
            try:
                amt = float(entry.get())
                if type == "Deposit":
                    success, msg = self.current_account.deposit(amt)
                else:
                    success, msg = self.current_account.withdraw(amt)
                
                if success:
                    save_accounts(self.accounts)
                    self.lbl_balance.config(text=f"${self.current_account.balance:,.2f}")
                    self.update_history_display()
                    messagebox.showinfo("Success", msg)
                    top.destroy()
                else:
                    messagebox.showerror("Error", msg)
            except ValueError:
                messagebox.showerror("Error", "Enter a valid number!")

        tk.Button(top, text="Confirm", bg="#1a73e8", fg="white", command=proceed).pack(pady=10)

    def update_history_display(self):
        self.history_text.config(state="normal")
        self.history_text.delete('1.0', tk.END)
        for t in reversed(self.current_account.transactions):
            self.history_text.insert(tk.END, f"• {t}\n")
        self.history_text.config(state="disabled")

if __name__ == "__main__":
    root = tk.Tk()
    app = BankApp(root)
    root.mainloop()
