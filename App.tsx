/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Plus, 
  ArrowUpRight, 
  ArrowDownLeft, 
  Wallet, 
  History, 
  User, 
  Key, 
  LogOut, 
  ChevronRight,
  TrendingUp,
  Mail, 
  Phone, 
  Calendar,
  AlertCircle,
  CheckCircle2,
  FileCode
} from 'lucide-react';
import { BankAccount } from './lib/bank';

const STORAGE_KEY = 'bank_accounts_v1';

export default function App() {
  const [accounts, setAccounts] = useState<Record<string, any>>({});
  const [currentAccount, setCurrentAccount] = useState<BankAccount | null>(null);
  const [view, setView] = useState<'login' | 'register' | 'dashboard'>('login');
  const [amount, setAmount] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showSource, setShowSource] = useState(false);

  // Load accounts from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      setAccounts(JSON.parse(saved));
    }
  }, []);

  // Save accounts whenever they change
  const saveAccounts = (updatedAccounts: Record<string, any>) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedAccounts));
    setAccounts(updatedAccounts);
  };

  const handleRegister = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get('name') as string;
    const age = parseInt(formData.get('age') as string) || 0;
    const phone = formData.get('phone') as string;
    const email = formData.get('email') as string;
    const initialBalance = parseFloat(formData.get('balance') as string) || 0;

    if (!name.trim()) return setError('Name is required');
    if (age <= 0) return setError('Please enter a valid age');
    if (!phone.trim()) return setError('Phone number is required');
    if (!email.trim() || !email.includes('@')) return setError('Please enter a valid email');
    if (initialBalance < 0) return setError('Initial balance cannot be negative');

    const accountNumber = Math.floor(100000 + Math.random() * 900000).toString();
    const newAccount = new BankAccount(name, accountNumber, age, phone, email, initialBalance);
    
    const updated = { ...accounts, [accountNumber]: newAccount.toJSON() };
    saveAccounts(updated);
    
    // Auto-login after registration
    setCurrentAccount(newAccount);
    setSuccess(`Account created! Your Account Number: ${accountNumber}`);
    
    setTimeout(() => {
      setSuccess('');
      setView('dashboard');
    }, 10000);
  };

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const accNum = formData.get('accountNumber') as string;

    if (accounts[accNum]) {
      setCurrentAccount(BankAccount.fromJSON(accounts[accNum]));
      setView('dashboard');
      setError('');
    } else {
      setError('Account not found');
    }
  };

  const performTransaction = (type: 'deposit' | 'withdraw') => {
    if (!currentAccount) return;
    const val = parseFloat(amount);
    if (isNaN(val)) return setError('Invalid amount');

    const result = type === 'deposit' ? currentAccount.deposit(val) : currentAccount.withdraw(val);

    if (result.success) {
      const updated = { ...accounts, [currentAccount.accountNumber]: currentAccount.toJSON() };
      saveAccounts(updated);
      setSuccess(result.message);
      setAmount('');
      setError('');
    } else {
      setError(result.message);
    }
  };

  const handleLogout = () => {
    setCurrentAccount(null);
    setView('login');
    setAmount('');
    setError('');
    setSuccess('');
  };

  return (
    <div className="min-h-screen bg-[#F5F5F7] text-[#1D1D1F] font-sans selection:bg-blue-100">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 h-16 bg-white/80 backdrop-blur-md border-b border-[#E5E5E7] flex items-center justify-between px-6 z-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <Wallet className="text-white w-5 h-5" />
          </div>
          <span className="font-semibold tracking-tight text-lg">YKBANK</span>
        </div>
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setShowSource(!showSource)}
            className="flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-blue-600 transition-colors"
          >
            <FileCode size={18} />
            <span className="hidden sm:inline">Python Source</span>
          </button>
          {view === 'dashboard' && (
            <button 
              onClick={handleLogout}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <LogOut className="text-gray-500 hover:text-red-500" size={20} />
            </button>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-24 pb-12 px-6 max-w-4xl mx-auto">
        <AnimatePresence mode="wait">
          {view === 'login' && (
            <motion.div
              key="login"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-md mx-auto"
            >
              <div className="bg-white rounded-3xl p-8 shadow-sm border border-[#E5E5E7]">
                <h1 className="text-2xl font-bold mb-2">Welcome Back</h1>
                <p className="text-gray-500 text-sm mb-8">Access your digital vault securely.</p>
                
                <form onSubmit={handleLogin} className="space-y-4">
                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1 block">Account Number</label>
                    <div className="relative">
                      <Key className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                      <input 
                        name="accountNumber"
                        type="text" 
                        placeholder="e.g. 123456" 
                        required
                        className="w-full bg-[#F5F5F7] border-none rounded-xl py-3 pl-10 pr-4 text-sm focus:ring-2 focus:ring-blue-500/20 transition-all outline-none"
                      />
                    </div>
                  </div>
                  <button className="w-full bg-blue-600 text-white rounded-xl py-3 font-semibold hover:bg-blue-700 transition-colors">
                    Access Account
                  </button>
                </form>

                <div className="mt-8 pt-6 border-t border-[#F5F5F7] text-center">
                  <p className="text-sm text-gray-500">
                    New to YKBANK?{' '}
                    <button onClick={() => setView('register')} className="text-blue-600 font-semibold hover:underline">
                      Create an account
                    </button>
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {view === 'register' && (
            <motion.div
              key="register"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-md mx-auto"
            >
              {/* Global Alerts inside the flow for registration success specifically */}
              {success && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-green-50 border border-green-200 p-6 rounded-2xl mb-6 text-center"
                >
                  <CheckCircle2 className="text-green-600 mx-auto mb-2" size={32} />
                  <h3 className="text-green-800 font-bold text-lg">Account Successfully Created!</h3>
                  <div className="mt-4 bg-white p-3 rounded-xl border border-green-100 shadow-sm">
                    <p className="text-xs text-gray-500 uppercase tracking-widest font-bold">Your Account Number</p>
                    <p className="text-2xl font-mono font-bold text-green-700 tracking-tighter">{currentAccount?.accountNumber}</p>
                  </div>
                  <p className="text-sm text-green-600 mt-4">Please save this number for future logins.</p>
                  <button 
                    onClick={() => { setSuccess(''); setView('dashboard'); }}
                    className="mt-6 bg-green-600 text-white px-6 py-2 rounded-full font-bold hover:bg-green-700 transition-all"
                  >
                    Proceed to Dashboard
                  </button>
                </motion.div>
              )}

              <div className="bg-white rounded-3xl p-8 shadow-sm border border-[#E5E5E7] overflow-hidden">
                {!success && (
                  <>
                    <h1 className="text-2xl font-bold mb-2">Join YKBANK</h1>
                    <p className="text-gray-500 text-sm mb-8">Start your journey to financial freedom.</p>
                    
                    <form onSubmit={handleRegister} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1 block">Full Name</label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input 
                          name="name"
                          type="text" 
                          placeholder="John Doe" 
                          required
                          className="w-full bg-[#F5F5F7] border-none rounded-xl py-3 pl-10 pr-4 text-sm focus:ring-2 focus:ring-blue-500/20 transition-all outline-none"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1 block">Age</label>
                      <div className="relative">
                        <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input 
                          name="age"
                          type="number" 
                          placeholder="25" 
                          required
                          min="1"
                          className="w-full bg-[#F5F5F7] border-none rounded-xl py-3 pl-10 pr-4 text-sm focus:ring-2 focus:ring-blue-500/20 transition-all outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1 block">Phone Number</label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input 
                          name="phone"
                          type="tel" 
                          placeholder="+1 234 567 890" 
                          required
                          className="w-full bg-[#F5F5F7] border-none rounded-xl py-3 pl-10 pr-4 text-sm focus:ring-2 focus:ring-blue-500/20 transition-all outline-none"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1 block">Email Address</label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input 
                          name="email"
                          type="email" 
                          placeholder="john@example.com" 
                          required
                          className="w-full bg-[#F5F5F7] border-none rounded-xl py-3 pl-10 pr-4 text-sm focus:ring-2 focus:ring-blue-500/20 transition-all outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1 block">Initial Deposit ($)</label>
                    <div className="relative">
                      <Plus className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                      <input 
                        name="balance"
                        type="number" 
                        placeholder="0.00" 
                        className="w-full bg-[#F5F5F7] border-none rounded-xl py-3 pl-10 pr-4 text-sm focus:ring-2 focus:ring-blue-500/20 transition-all outline-none"
                      />
                    </div>
                  </div>
                  <button className="w-full bg-blue-600 text-white rounded-xl py-3 font-semibold hover:bg-blue-700 transition-colors">
                    Register Account
                  </button>
                </form>

                <div className="mt-8 pt-6 border-t border-[#F5F5F7] text-center">
                  <p className="text-sm text-gray-500">
                    Already have an account?{' '}
                    <button onClick={() => setView('login')} className="text-blue-600 font-semibold hover:underline">
                      Login here
                    </button>
                  </p>
                </div>
                  </>
                )}
              </div>
            </motion.div>
          )}

          {view === 'dashboard' && currentAccount && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-6"
            >
              {/* Profile Bar */}
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-3xl font-bold tracking-tight">Bonjour, {currentAccount.name}</h2>
                  <p className="text-gray-500 flex items-center gap-1.5 mt-1">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                    Account: {currentAccount.accountNumber}
                  </p>
                </div>
              </div>

              {/* Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Balance Card */}
                <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-[#E5E5E7] flex flex-col justify-between min-h-[220px]">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-1">Total Balance</p>
                    <h3 className="text-5xl font-light tracking-tight">
                      <span className="text-gray-300">$</span>
                      {currentAccount.balance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </h3>
                  </div>
                  <div className="flex gap-4 mt-8">
                    <div className="flex items-center gap-2 text-green-600 text-sm font-medium bg-green-50 px-3 py-1.5 rounded-full">
                      <TrendingUp size={16} />
                      <span>+2.4% this month</span>
                    </div>
                  </div>
                </div>

                {/* Quick Actions Card */}
                <div className="bg-[#1D1D1F] rounded-[2rem] p-8 shadow-lg text-white flex flex-col justify-between">
                  <h3 className="text-xl font-medium mb-6">Quick Actions</h3>
                  <div className="space-y-4">
                    <div className="relative">
                      <input 
                        type="number" 
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        placeholder="Enter amount (0.00)"
                        className="w-full bg-white/10 border-none rounded-2xl py-4 px-4 text-white placeholder:text-gray-500 focus:ring-2 focus:ring-blue-500 transition-all outline-none"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <button 
                        onClick={() => performTransaction('deposit')}
                        className="flex items-center justify-center gap-2 bg-white text-black py-4 rounded-2xl font-bold hover:bg-gray-200 transition-colors"
                      >
                        <ArrowUpRight size={20} />
                        Deposit
                      </button>
                      <button 
                         onClick={() => performTransaction('withdraw')}
                         className="flex items-center justify-center gap-2 bg-blue-600 text-white py-4 rounded-2xl font-bold hover:bg-blue-700 transition-colors"
                      >
                        <ArrowDownLeft size={20} />
                        Withdraw
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Transactions List */}
              <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-[#E5E5E7]">
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-xl font-bold flex items-center gap-2">
                    <History size={22} className="text-gray-400" />
                    Transaction History
                  </h3>
                  <button className="text-blue-600 text-sm font-semibold hover:underline">View All</button>
                </div>

                <div className="space-y-3">
                  {currentAccount.transactions.map((t, idx) => (
                    <motion.div 
                      key={`${t}-${idx}`}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      className="flex items-center justify-between p-4 bg-[#F5F5F7] rounded-2xl hover:bg-gray-100 transition-colors cursor-default"
                    >
                      <div className="flex items-center gap-4">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center shadow-sm ${
                          t.includes('Depo') ? 'bg-green-100 text-green-600' : 
                          t.includes('With') ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'
                        }`}>
                          {t.includes('Depo') ? <ArrowUpRight size={18} /> : 
                           t.includes('With') ? <ArrowDownLeft size={18} /> : <Plus size={18} />}
                        </div>
                        <div>
                          <p className="font-semibold text-sm">{t.split(':')[0]}</p>
                          <p className="text-xs text-gray-400">{t.includes(' - ') ? t.split(' - ')[1] : 'Just now'}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className={`font-bold ${
                          t.includes('Depo') ? 'text-green-600' : 
                          t.includes('With') ? 'text-red-600' : ''
                        }`}>
                          {t.includes(' - ') ? t.split(' - ')[0].split(':')[1] : (t.split(':')[1] || t)}
                        </p>
                        <p className="text-[10px] text-gray-400 uppercase tracking-widest font-semibold flex items-center gap-1 justify-end">
                          Completed <CheckCircle2 size={10} />
                        </p>
                      </div>
                    </motion.div>
                  ))}
                  {currentAccount.transactions.length === 0 && (
                    <div className="text-center py-12 text-gray-400 italic">
                      No transactions recorded yet.
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Global Alerts */}
      <div className="fixed bottom-6 right-6 space-y-2 z-[60]">
        <AnimatePresence>
          {error && (
            <motion.div
              key="error-alert"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="bg-white border-l-4 border-red-500 shadow-2xl p-4 rounded-xl flex items-center gap-3 min-w-[300px]"
            >
              <AlertCircle className="text-red-500" size={20} />
              <p className="text-sm font-medium pr-8">{error}</p>
              <button onClick={() => setError('')} className="absolute right-3 text-gray-300 hover:text-gray-500">×</button>
            </motion.div>
          )}
          {success && (
            <motion.div
              key="success-alert"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="bg-white border-l-4 border-green-500 shadow-2xl p-4 rounded-xl flex items-center gap-3 min-w-[300px]"
            >
              <CheckCircle2 className="text-green-500" size={20} />
              <p className="text-sm font-medium pr-8">{success}</p>
              <button onClick={() => setSuccess('')} className="absolute right-3 text-gray-300 hover:text-gray-500">×</button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Python Source View Modal */}
      <AnimatePresence>
        {showSource && (
          <motion.div 
            key="source-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-6"
          >
            <motion.div 
              key="source-modal-content"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-[#1D1D1F] w-full max-w-4xl h-[80vh] rounded-3xl overflow-hidden shadow-2xl flex flex-col"
            >
              <div className="p-4 border-b border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  <span className="ml-2 text-xs font-mono text-gray-400">bank_system.py</span>
                </div>
                <button 
                  onClick={() => setShowSource(false)}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Close
                </button>
              </div>
              <div className="flex-1 overflow-auto p-6 font-mono text-sm leading-relaxed scrollbar-hide">
                <pre className="text-blue-400">
{`# --- Backend Logic (OOP) ---
class BankAccount:
    def __init__(self, name, account_number, balance=0.0):
        self.name = name
        self.account_number = account_number
        self.balance = balance
        self.transactions = []

    def deposit(self, amount):
        if amount > 0:
            self.balance += amount
            self.transactions.append(f"Deposited: $\{amount:.2f\}")
            return True, f"Successfully deposited $\{amount:.2f\}"
        return False, "Invalid deposit amount."

    def withdraw(self, amount):
        if 0 < amount <= self.balance:
            self.balance -= amount
            self.transactions.append(f"Withdrew: $\{amount:.2f\}")
            return True, f"Successfully withdrew $\{amount:.2f\}"
        elif amount > self.balance:
            return False, "Insufficient balance."
        return False, "Invalid withdrawal amount."

# [Click 'Python Source' button to view full logic]`}
                </pre>
                <div className="mt-4 p-4 bg-blue-500/10 rounded-xl border border-blue-500/20">
                  <p className="text-blue-200 text-xs">Note: The full source code is available in the 'bank_system.py' file in the project folder.</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

