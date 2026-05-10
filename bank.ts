/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export class BankAccount {
  name: string;
  accountNumber: string;
  balance: number;
  age: number;
  phone: string;
  email: string;
  transactions: string[];

  constructor(name: string, accountNumber: string, age: number, phone: string, email: string, balance: number = 0) {
    this.name = name;
    this.accountNumber = accountNumber;
    this.age = age;
    this.phone = phone;
    this.email = email;
    this.balance = balance;
    this.transactions = [`Account created with $${balance.toLocaleString()}`];
  }

  deposit(amount: number): { success: boolean; message: string } {
    if (amount <= 0) {
      return { success: false, message: "Amount must be greater than zero." };
    }
    this.balance += amount;
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    this.transactions.unshift(`Deposited: $${amount.toLocaleString()} - ${time}`);
    return { success: true, message: `Successfully deposited $${amount.toLocaleString()}` };
  }

  withdraw(amount: number): { success: boolean; message: string } {
    if (amount <= 0) {
      return { success: false, message: "Amount must be greater than zero." };
    }
    if (amount > this.balance) {
      return { success: false, message: "Insufficient funds." };
    }
    this.balance -= amount;
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    this.transactions.unshift(`Withdrew: $${amount.toLocaleString()} - ${time}`);
    return { success: true, message: `Successfully withdrew $${amount.toLocaleString()}` };
  }

  toJSON() {
    return {
      name: this.name,
      accountNumber: this.accountNumber,
      balance: this.balance,
      age: this.age,
      phone: this.phone,
      email: this.email,
      transactions: this.transactions,
    };
  }

  static fromJSON(data: any): BankAccount {
    const acc = new BankAccount(data.name, data.accountNumber, data.age, data.phone, data.email, data.balance);
    acc.transactions = data.transactions || [];
    return acc;
  }
}
