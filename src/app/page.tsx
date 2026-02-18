"use client";

import Link from "next/link";
import React, { useState } from "react";
import { Gift, Heart, Share2, RotateCcw, Send } from "lucide-react";

export default function ChineseNewYear() {
  const [isOpened, setIsOpened] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [message, setMessage] = useState("");

  const handleSend = () => {
    if (message.trim() === "") return alert("พิมพ์คำอวยพรนิดนึงนะครับ");
    setIsSent(true);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'อั่งเปาจากใจ',
          text: message,
          url: window.location.href,
        });
      } catch (err) { console.log(err); }
    } else {
      alert("ก๊อปปี้ข้อความไปส่งให้เพื่อนได้เลย: " + message);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden font-sans"
      style={{
        backgroundImage: "url('/ma.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <main className="z-10 w-full max-w-md">
        {/* ปุ่มเข้าสู่ระบบ */}
        <div className="mt-4 flex justify-end">
          <Link href="/login" className="inline-flex items-center gap-2 px-4 py-2 bg-yellow-400 text-red-900 rounded-full font-semibold shadow-md">
            เข้าสู่ระบบ
          </Link>
        </div>

        {!isSent ? (
          /* --- หน้าแรก & หน้าเขียนคำอวยพร --- */
          <div className="text-center">
            <h1 className="text-4xl font-bold text-yellow-400 mb-2 drop-shadow-md">
              Happy Chinese New Year
            </h1>
            <p className="text-yellow-200 mb-8 font-light italic">"ซินเจียยู่อี่ ซินนี้ฮวดไช้"</p>

            {!isOpened ? (
              <div 
                onClick={() => setIsOpened(true)}
                className="cursor-pointer group relative bg-red-600 w-64 h-96 mx-auto rounded-2xl shadow-2xl border-4 border-yellow-500 flex flex-col items-center justify-between py-12 transition-transform hover:scale-105"
              >
                <div className="w-20 h-20 bg-yellow-500 rounded-full flex items-center justify-center shadow-inner border-4 border-red-700">
                  <span className="text-red-800 font-bold text-3xl">開</span>
                </div>
                <div className="text-yellow-400 font-semibold animate-pulse">คลิกเพื่อเริ่มสร้างอั่งเปา</div>
              </div>
            ) : (
              <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border-t-[12px] border-red-600 p-8 animate-in fade-in zoom-in">
                <div className="bg-red-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                   <Heart className="text-red-500 fill-red-500 w-8 h-8" />
                </div>
                <h2 className="text-2xl font-bold text-gray-800 mb-6">เขียนคำอวยพร</h2>
                <textarea
                  value={message}
                  className="w-full p-4 border-2 border-red-100 rounded-xl focus:border-yellow-500 outline-none min-h-[150px] text-gray-700 text-lg"
                  placeholder="ขอให้ปีนี้เฮงๆ รวยๆ..."
                  onChange={(e) => setMessage(e.target.value)}
                />
                <button 
                  onClick={handleSend}
                  className="w-full mt-6 bg-red-600 hover:bg-red-700 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 shadow-lg"
                >
                  <Send className="w-5 h-5" /> สร้างการ์ดอั่งเปา
                </button>
              </div>
            )}
          </div>
        ) : (
          /* --- หน้าผลลัพธ์: ซองอั่งเปาพร้อมคำอวยพร --- */
          <div className="animate-in slide-in-from-bottom duration-500">
            <div className="relative bg-red-600 w-72 h-[450px] mx-auto rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] border-4 border-yellow-500 flex flex-col overflow-hidden">
              {/* ส่วนหัวซอง */}
              <div className="h-24 bg-red-700 border-b-2 border-yellow-500/30 flex items-center justify-center">
                <span className="text-yellow-500 text-5xl">🧧</span>
              </div>
              
              {/* เนื้อหาการ์ดข้างใน */}
              <div className="flex-1 p-6 flex flex-col items-center justify-center text-center">
                <p className="text-yellow-200 text-[10px] tracking-widest uppercase mb-4">Best Wishes</p>
                <div className="bg-white/10 w-full p-4 rounded-lg border border-yellow-500/20">
                  <p className="text-white text-xl font-medium leading-relaxed">
                    {message}
                  </p>
                </div>
                <div className="mt-8">
                   <p className="text-yellow-400 font-bold text-2xl drop-shadow-sm">吉祥如意</p>
                   <p className="text-yellow-500/80 text-xs mt-1">LUNAR NEW YEAR 2026</p>
                </div>
              </div>
              
              {/* ตกแต่งท้ายซอง */}
              <div className="h-10 bg-red-700/50 flex justify-around items-center">
                <span className="text-yellow-600 text-xs">福</span>
                <span className="text-yellow-600 text-xs">禄</span>
                <span className="text-yellow-600 text-xs">寿</span>
              </div>
            </div>

            {/* ปุ่มแชร์ */}
            <div className="flex flex-col gap-3 mt-8 w-72 mx-auto">
              <button 
                onClick={handleShare}
                className="bg-yellow-500 hover:bg-yellow-400 text-red-900 font-bold py-4 rounded-full flex items-center justify-center gap-2 shadow-xl transition-all active:scale-95"
              >
                <Share2 className="w-6 h-6" /> ส่งต่ออั่งเปานี้
              </button>
              <button 
                onClick={() => { setIsSent(false); setIsOpened(false); }}
                className="text-yellow-200/60 text-sm flex items-center justify-center gap-2 mt-2"
              >
                <RotateCcw className="w-4 h-4" /> สร้างใหม่
              </button>
            </div>
          </div>
        )}
      </main>

      <footer className="absolute bottom-6 text-yellow-600/40 text-[10px] tracking-widest uppercase">
        Prosperity & Wealth Forever
      </footer>
    </div>
  );
}