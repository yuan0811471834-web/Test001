"use client";

import React, { useState } from "react";
import { User, Lock, Eye, EyeOff, LogIn } from "lucide-react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return alert("กรุณากรอกอีเมลหรือชื่อผู้ใช้");
    if (!password.trim()) return alert("กรุณากรอกรหัสผ่าน");
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
    }, 900);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-red-800 via-red-700 to-red-600 flex items-center justify-center p-6 relative overflow-hidden font-sans">
      {/* ตกแต่งพื้นหลัง: โคมไฟและเมฆ */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-10 -left-8 opacity-20 text-[140px]">☁️</div>
        <div className="absolute top-10 right-6 opacity-30 text-[110px]">🏮</div>
        <div className="absolute bottom-8 left-10 opacity-25 text-[120px]">🏮</div>
        <div className="absolute bottom-6 right-24 opacity-15 text-[200px]">☁️</div>
      </div>

      <main className="z-10 w-full max-w-md">
        <div className="bg-red-50/5 border border-yellow-400/10 backdrop-blur-sm rounded-2xl shadow-2xl p-8">
          <header className="text-center mb-6">
            <div className="mx-auto w-20 h-20 rounded-full bg-yellow-500/95 flex items-center justify-center shadow-md border-4 border-red-700">
              <span className="text-red-800 font-bold text-2xl">🧧</span>
            </div>
            <h1 className="text-2xl font-bold text-yellow-300 mt-4">เข้าสู่ระบบ</h1>
            <p className="text-yellow-100/70 text-sm mt-1">ตรุษจีน ค้าขายรุ่งเรือง เฮง ๆ ปัง ๆ</p>
          </header>

          {!success ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <label className="block">
                <div className="flex items-center gap-2 text-yellow-200 text-sm mb-2">
                  <User className="w-4 h-4" /> ชื่อผู้ใช้ / อีเมล
                </div>
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-white/90 text-gray-800 placeholder-gray-400 focus:outline-none border border-red-100"
                  placeholder="ตัวอย่าง: you@example.com"
                />
              </label>

              <label className="block relative">
                <div className="flex items-center gap-2 text-yellow-200 text-sm mb-2">
                  <Lock className="w-4 h-4" /> รหัสผ่าน
                </div>
                <input
                  type={showPass ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-white/90 text-gray-800 placeholder-gray-400 focus:outline-none border border-red-100"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPass((s) => !s)}
                  className="absolute right-3 top-11 transform -translate-y-1/2 text-red-700/80"
                  aria-label="toggle password"
                >
                  {showPass ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </label>

              <div className="flex items-center justify-between text-sm text-yellow-100/85">
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="accent-yellow-400" />
                  จดจำฉัน
                </label>
                <a className="text-yellow-200/90 hover:underline cursor-pointer">ลืมรหัสผ่าน?</a>
              </div>

              <button
                type="submit"
                className="w-full mt-2 bg-yellow-400 hover:bg-yellow-300 text-red-900 font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition active:scale-95"
                disabled={loading}
              >
                <LogIn className="w-5 h-5" /> {loading ? "กำลังเข้าสู่ระบบ..." : "เข้าสู่ระบบ"}
              </button>

              <div className="text-center text-yellow-100/70 text-xs mt-2">
                หรือเข้าสู่ระบบด้วย
                <div className="flex items-center justify-center gap-4 mt-3">
                  <button className="bg-white/10 px-3 py-2 rounded-md text-yellow-100">Google</button>
                  <button className="bg-white/10 px-3 py-2 rounded-md text-yellow-100">Facebook</button>
                </div>
              </div>
            </form>
          ) : (
            <div className="text-center py-8">
              <div className="mx-auto w-20 h-20 rounded-full bg-yellow-400 flex items-center justify-center shadow-md border-4 border-red-700">
                <span className="text-red-800 font-bold">🎉</span>
              </div>
              <h2 className="text-yellow-200 font-bold text-xl mt-4">ยินดีด้วย! เข้าสู่ระบบสำเร็จ</h2>
              <p className="text-yellow-100/80 mt-2">ขอให้ปีนี้โชคดี ร่ำรวย เฮง ๆ</p>
              <button
                onClick={() => (window.location.href = "/")}
                className="mt-6 bg-yellow-400 hover:bg-yellow-300 text-red-900 font-bold py-3 px-6 rounded-full"
              >
                กลับสู่หน้าหลัก
              </button>
            </div>
          )}
        </div>

        <footer className="text-center mt-6 text-yellow-200/50 text-[11px] tracking-widest">
          Prosperity & Wealth — ตรุษจีน 2026
        </footer>
      </main>
    </div>
  );
}