import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  ShieldCheck, Lock, ChevronLeft, CheckCircle2,
  CreditCard, ArrowRight, Building2, Smartphone,
} from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import toast from 'react-hot-toast';
import api from '../lib/api';

/* ──────────────────────────────────────────
   INLINE SVG CARD BRAND ICONS
────────────────────────────────────────── */
const MastercardIcon = ({ size = 38 }) => (
  <svg viewBox="0 0 38 24" width={size} xmlns="http://www.w3.org/2000/svg">
    <rect width="38" height="24" rx="4" fill="#1a1a1a"/>
    <circle cx="14" cy="12" r="8" fill="#EB001B"/>
    <circle cx="24" cy="12" r="8" fill="#F79E1B"/>
    <path d="M19 6.8a8 8 0 010 10.4A8 8 0 0119 6.8z" fill="#FF5F00"/>
  </svg>
);
const VisaIcon = ({ size = 38 }) => (
  <svg viewBox="0 0 38 24" width={size} xmlns="http://www.w3.org/2000/svg">
    <rect width="38" height="24" rx="4" fill="#1A1F71"/>
    <text x="5" y="16" fontFamily="Arial" fontWeight="900" fontSize="13" fill="white" fontStyle="italic">VISA</text>
  </svg>
);
const AmexIcon = ({ size = 38 }) => (
  <svg viewBox="0 0 38 24" width={size} xmlns="http://www.w3.org/2000/svg">
    <rect width="38" height="24" rx="4" fill="#2E77BC"/>
    <text x="4" y="16" fontFamily="Arial" fontWeight="900" fontSize="9" fill="white">AMEX</text>
    <rect x="3" y="17" width="32" height="1.5" fill="white" opacity="0.4"/>
  </svg>
);
const DiscoverIcon = ({ size = 38 }) => (
  <svg viewBox="0 0 38 24" width={size} xmlns="http://www.w3.org/2000/svg">
    <rect width="38" height="24" rx="4" fill="#F76F20"/>
    <circle cx="26" cy="12" r="8" fill="#FFBE00" opacity="0.7"/>
    <text x="3" y="16" fontFamily="Arial" fontWeight="700" fontSize="7" fill="white">DISCOVER</text>
  </svg>
);

/* ──────────────────────────────────────────
   PAYMENT METHOD CONFIG
────────────────────────────────────────── */
const METHODS = [
  {
    id: 'bkash',
    label: 'bKash',
    subLabel: 'Mobile Banking',
    accent: '#D12053',
    lightBg: '#FFF0F4',
    icon: (active) => (
      <div className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 transition-transform duration-300"
        style={{ background: active ? '#D12053' : '#FDF1F5' }}>
        <Smartphone className="w-6 h-6" style={{ color: active ? '#fff' : '#D12053' }} />
      </div>
    ),
  },
  {
    id: 'citybank',
    label: 'City Bank',
    subLabel: 'Bank Transfer · AMEX',
    accent: '#2E77BC',
    lightBg: '#EFF6FF',
    icon: (active) => (
      <div className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 transition-transform duration-300"
        style={{ background: active ? '#2E77BC' : '#EFF6FF' }}>
        <Building2 className="w-6 h-6" style={{ color: active ? '#fff' : '#2E77BC' }} />
      </div>
    ),
  },
  {
    id: 'card',
    label: 'Card Payment',
    subLabel: 'Visa · Mastercard',
    accent: '#7C3AED',
    lightBg: '#F5F3FF',
    icon: (active) => (
      <div className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 transition-transform duration-300"
        style={{ background: active ? '#7C3AED' : '#F5F3FF' }}>
        <CreditCard className="w-6 h-6" style={{ color: active ? '#fff' : '#7C3AED' }} />
      </div>
    ),
  },
];

/* ──────────────────────────────────────────
   PANEL: bKash
────────────────────────────────────────── */
const BkashPanel = ({ transactionId, setTransactionId }) => (
  <div className="space-y-5 animate-panel-in">
    <div className="rounded-2xl border border-pink-100 bg-pink-50 p-5">
      <p className="text-[10px] font-black text-pink-400 uppercase tracking-widest mb-2">bKash Merchant Number</p>
      <p className="text-2xl font-black text-slate-800 tracking-widest font-mono">01700-000000</p>
      <div className="mt-3 flex items-center gap-2 text-xs text-slate-500 font-medium">
        <span className="px-2 py-0.5 rounded-full bg-pink-100 text-pink-600 font-black text-[10px] uppercase tracking-wider">Step 1</span>
        Open bKash → Send Money → Enter number above
      </div>
      <div className="mt-2 flex items-center gap-2 text-xs text-slate-500 font-medium">
        <span className="px-2 py-0.5 rounded-full bg-pink-100 text-pink-600 font-black text-[10px] uppercase tracking-wider">Step 2</span>
        Enter course price as amount, use your name as reference
      </div>
      <div className="mt-2 flex items-center gap-2 text-xs text-slate-500 font-medium">
        <span className="px-2 py-0.5 rounded-full bg-pink-100 text-pink-600 font-black text-[10px] uppercase tracking-wider">Step 3</span>
        Copy the TrxID from your confirmation SMS below
      </div>
    </div>
    <div className="space-y-2">
      <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 flex items-center gap-2">
        <Lock className="w-3.5 h-3.5" /> bKash Transaction ID
      </label>
      <input
        type="text"
        placeholder="e.g. 8F3GH9K2L1"
        value={transactionId}
        onChange={e => setTransactionId(e.target.value.toUpperCase())}
        className="w-full h-14 border-2 border-slate-100 focus:border-pink-400 rounded-2xl px-5 text-lg font-black tracking-[0.15em] placeholder:text-slate-200 placeholder:tracking-normal placeholder:font-medium outline-none transition-all duration-200 bg-white"
      />
    </div>
  </div>
);

/* ──────────────────────────────────────────
   PANEL: City Bank
────────────────────────────────────────── */
const CityBankPanel = ({ transactionId, setTransactionId }) => (
  <div className="space-y-5 animate-panel-in">
    <div className="rounded-2xl border border-blue-100 bg-blue-50 p-5 space-y-3">
      {[
        ['Bank Name', 'City Bank PLC'],
        ['Account Number', '1503211553001'],
        ['Branch', 'Gulshan, Dhaka'],
        ['Routing No.', '225261979'],
      ].map(([label, val], i) => (
        <div key={i}>
          <div className="flex justify-between items-center">
            <span className="text-[10px] font-black text-blue-400 uppercase tracking-widest">{label}</span>
            <span className="font-black text-slate-800 text-sm font-mono tracking-wider">{val}</span>
          </div>
          {i < 3 && <div className="w-full h-px bg-blue-100 mt-3" />}
        </div>
      ))}
    </div>
    <div className="space-y-2">
      <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 flex items-center gap-2">
        <Lock className="w-3.5 h-3.5" /> Transfer Reference / TXN ID
      </label>
      <input
        type="text"
        placeholder="e.g. CITY-TXN-20260317"
        value={transactionId}
        onChange={e => setTransactionId(e.target.value.toUpperCase())}
        className="w-full h-14 border-2 border-slate-100 focus:border-blue-400 rounded-2xl px-5 text-lg font-black tracking-[0.15em] placeholder:text-slate-200 placeholder:tracking-normal placeholder:font-medium outline-none transition-all duration-200 bg-white"
      />
    </div>
  </div>
);

/* ──────────────────────────────────────────
   PANEL: Card Payment
────────────────────────────────────────── */
const CardPanel = ({ cardData, setCardData }) => {
  const fmt4 = v => v.replace(/\D/g,'').slice(0,16).replace(/(.{4})/g,'$1 ').trim();
  const fmtExp = v => { const c = v.replace(/\D/g,'').slice(0,4); return c.length>2 ? c.slice(0,2)+'/'+c.slice(2) : c; };
  const set = (f,v) => setCardData(p => ({...p,[f]:v}));

  return (
    <div className="space-y-4 animate-panel-in">
      {/* Live card preview */}
      <div className="relative h-48 rounded-3xl overflow-hidden select-none"
        style={{ background: 'linear-gradient(135deg,#4f46e5 0%,#7c3aed 55%,#ec4899 100%)' }}>
        {/* decorative circles */}
        <div className="absolute -top-8 -right-8 w-40 h-40 rounded-full border-2 border-white/10" />
        <div className="absolute -top-2 -right-2 w-24 h-24 rounded-full border border-white/10" />
        <div className="absolute inset-0 backdrop-blur-[1px]" />
        <div className="relative z-10 p-6 h-full flex flex-col justify-between">
          <div className="flex justify-between items-start">
            {/* chip */}
            <div className="w-10 h-8 rounded-md bg-gradient-to-br from-yellow-200 to-yellow-400 flex items-center justify-center opacity-90">
              <div className="w-6 h-5 border border-yellow-600/30 rounded-sm" />
            </div>
            <MastercardIcon size={42} />
          </div>
          <div>
            <p className="text-white/40 text-[9px] font-black uppercase tracking-widest mb-1">Card Number</p>
            <p className="text-white font-black tracking-[0.15em] text-xl font-mono">
              {cardData.number || '•••• •••• •••• ••••'}
            </p>
            <div className="flex justify-between mt-4">
              <div>
                <p className="text-white/40 text-[9px] uppercase tracking-widest">Cardholder</p>
                <p className="text-white font-black text-xs tracking-wider">{cardData.name || 'YOUR NAME'}</p>
              </div>
              <div>
                <p className="text-white/40 text-[9px] uppercase tracking-widest">Expires</p>
                <p className="text-white font-black text-xs tracking-wider">{cardData.expiry || 'MM/YY'}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <input type="text" placeholder="Cardholder Name"
          value={cardData.name} onChange={e => set('name', e.target.value.toUpperCase())}
          className="w-full h-12 border-2 border-slate-100 focus:border-violet-400 rounded-2xl px-4 font-bold text-sm placeholder:text-slate-200 outline-none transition-all duration-200 bg-white" />
        <input type="text" placeholder="Card Number"
          value={cardData.number} onChange={e => set('number', fmt4(e.target.value))}
          className="w-full h-12 border-2 border-slate-100 focus:border-violet-400 rounded-2xl px-4 font-bold text-sm tracking-[0.12em] placeholder:text-slate-200 placeholder:tracking-normal outline-none transition-all duration-200 bg-white font-mono" />
        <div className="grid grid-cols-2 gap-3">
          <input type="text" placeholder="MM/YY"
            value={cardData.expiry} onChange={e => set('expiry', fmtExp(e.target.value))}
            className="w-full h-12 border-2 border-slate-100 focus:border-violet-400 rounded-2xl px-4 font-bold text-sm tracking-[0.12em] placeholder:text-slate-200 placeholder:tracking-normal outline-none transition-all duration-200 bg-white font-mono" />
          <input type="text" placeholder="CVV" maxLength={4}
            value={cardData.cvv} onChange={e => set('cvv', e.target.value.replace(/\D/g,'').slice(0,4))}
            className="w-full h-12 border-2 border-slate-100 focus:border-violet-400 rounded-2xl px-4 font-bold text-sm tracking-[0.12em] placeholder:text-slate-200 placeholder:tracking-normal outline-none transition-all duration-200 bg-white font-mono" />
        </div>
      </div>
    </div>
  );
};

/* ──────────────────────────────────────────
   MAIN COMPONENT
────────────────────────────────────────── */
export default function PaymentGateway() {
  const [cartItems, setCartItems]   = useState([]);
  const [selected, setSelected]     = useState('bkash');
  const [transactionId, setTxnId]   = useState('');
  const [cardData, setCardData]     = useState({ name:'', number:'', expiry:'', cvv:'' });
  const [processing, setProcessing] = useState(false);
  const [done, setDone]             = useState(false);
  const panelRef                    = useRef(null);
  const { user }                    = useAuthStore();
  const navigate                    = useNavigate();

  useEffect(() => {
    setCartItems(JSON.parse(localStorage.getItem('cart') || '[]'));
  }, []);

  const total = cartItems.reduce(
    (s, i) => s + (i.discountPrice > 0 ? i.discountPrice : i.price), 0
  );
  const activeMethod = METHODS.find(m => m.id === selected);

  const switchMethod = (id) => {
    setSelected(id);
    setTxnId('');
  };

  const validate = () => {
    if (!user)              { toast.error('Please login first'); navigate('/login'); return false; }
    if (!cartItems.length)  { toast.error('Your cart is empty'); return false; }
    if ((selected === 'bkash' || selected === 'citybank') && !transactionId.trim()) {
      toast.error('Please enter your Transaction ID'); return false;
    }
    if (selected === 'card') {
      if (!cardData.number || !cardData.name || !cardData.expiry || !cardData.cvv) {
        toast.error('Please fill in all card details'); return false;
      }
    }
    return true;
  };

  const handlePay = async () => {
    if (!validate()) return;
    setProcessing(true);
    const txn = selected === 'card'
      ? `CARD-${cardData.number.replace(/\s/g,'').slice(-4)}`
      : transactionId;
    try {
      // Sequential API calls for each cart item
      for (const item of cartItems) {
        await api.post('/enrollments/purchase', {
          courseId:      item._id,
          paymentMethod: selected,
          transactionId: txn,
        });
      }
      localStorage.removeItem('cart');
      window.dispatchEvent(new Event('cartUpdate'));
      setDone(true);
    } catch (err) {
      const msg = err.response?.data?.message || 'Payment failed — please try again.';
      toast.error(msg);
    } finally {
      setProcessing(false);
    }
  };

  /* ─── SUCCESS SCREEN ─── */
  if (done) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 py-20"
        style={{ background: 'linear-gradient(160deg,#f0fdf4 0%,#eff6ff 50%,#fdf4ff 100%)' }}>
        <div className="bg-white rounded-[3rem] p-14 max-w-md w-full text-center border border-slate-100"
          style={{ boxShadow:'0 40px 80px -20px rgba(79,70,229,0.15)', animation:'successPop 0.5s cubic-bezier(0.34,1.56,0.64,1)' }}>
          {/* Animated ring */}
          <div className="relative w-28 h-28 mx-auto mb-8">
            <div className="absolute inset-0 rounded-full bg-emerald-50 border-4 border-emerald-100" />
            <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-emerald-400"
              style={{ animation:'spin 1s linear infinite' }} />
            <div className="absolute inset-2 rounded-full bg-white flex items-center justify-center">
              <CheckCircle2 className="w-10 h-10 text-emerald-500" />
            </div>
          </div>

          <h2 className="text-4xl font-black text-slate-900 tracking-tighter mb-2">Payment Sent!</h2>
          <p className="text-slate-500 font-medium mb-1">Your enrollment is
            <span className="text-amber-500 font-black"> pending verification</span>.
          </p>
          <p className="text-slate-400 text-sm font-medium mt-2 mb-10 leading-relaxed">
            Our team will confirm your payment and activate your<br/>course access within a few hours.
          </p>

          {/* Receipt-style summary */}
          <div className="bg-slate-50 rounded-2xl p-5 mb-8 text-left border border-slate-100 space-y-2">
            <div className="flex justify-between text-xs">
              <span className="text-slate-400 font-semibold uppercase tracking-widest">Method</span>
              <span className="font-black text-slate-700 capitalize">{activeMethod?.label}</span>
            </div>
            {transactionId && (
              <div className="flex justify-between text-xs">
                <span className="text-slate-400 font-semibold uppercase tracking-widest">Txn ID</span>
                <span className="font-black text-slate-700 font-mono">{transactionId}</span>
              </div>
            )}
            <div className="flex justify-between text-xs pt-1 border-t border-slate-100">
              <span className="text-slate-400 font-semibold uppercase tracking-widest">Total Paid</span>
              <span className="font-black text-indigo-600">৳{total.toLocaleString()}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button onClick={() => navigate('/courses')}
              className="h-14 rounded-2xl border-2 border-slate-100 font-black text-slate-600 hover:border-indigo-200 hover:text-indigo-600 transition-all text-sm">
              Browse Courses
            </button>
            <button onClick={() => navigate('/dashboard')}
              className="h-14 rounded-2xl font-black text-white text-sm transition-all hover:-translate-y-0.5 active:scale-95"
              style={{ background:'linear-gradient(135deg,#4f46e5,#7c3aed)', boxShadow:'0 8px 20px -4px rgba(79,70,229,0.4)' }}>
              My Dashboard
            </button>
          </div>
        </div>
      </div>
    );
  }

  /* ─── MAIN PAYMENT SCREEN ─── */
  return (
    <>
      {/* Page-level keyframes injected once */}
      <style>{`
        @keyframes panelIn {
          from { opacity:0; transform:translateY(12px); }
          to   { opacity:1; transform:translateY(0); }
        }
        @keyframes successPop {
          from { opacity:0; transform:scale(0.85); }
          to   { opacity:1; transform:scale(1); }
        }
        @keyframes spin {
          to { transform:rotate(360deg); }
        }
        @keyframes shimmer {
          0%   { transform:translateX(-100%) skewX(-12deg); }
          100% { transform:translateX(200%)  skewX(-12deg); }
        }
        .animate-panel-in  { animation: panelIn 0.35s cubic-bezier(0.22,1,0.36,1) both; }
        .pay-btn-shimmer::after {
          content:'';
          position:absolute;
          inset:0;
          background:linear-gradient(90deg,transparent,rgba(255,255,255,0.18),transparent);
          animation: shimmer 2.2s infinite;
        }
      `}</style>

      <div className="min-h-screen pt-28 pb-24 px-4"
        style={{ background:'linear-gradient(160deg,#f8fafc 0%,#eff6ff 40%,#fdf4ff 100%)' }}>
        <div className="max-w-6xl mx-auto">

          {/* ── Header ── */}
          <div className="mb-12">
            <Link to="/cart"
              className="inline-flex items-center gap-1.5 text-indigo-500 font-black text-[11px] uppercase tracking-widest mb-5 hover:-translate-x-1 transition-transform duration-200">
              <ChevronLeft className="w-4 h-4" /> Back to Cart
            </Link>
            <h1 className="text-5xl font-black text-slate-900 tracking-tighter uppercase">
              Secure <span className="gradient-text">Checkout</span>
            </h1>
            <p className="text-slate-500 font-medium mt-2 text-lg">
              {cartItems.length} course{cartItems.length !== 1 ? 's' : ''} · Total
              <span className="font-black text-slate-800"> ৳{total.toLocaleString()}</span>
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">

            {/* ──────────── LEFT: Payment Panel ──────────── */}
            <div className="lg:col-span-7">
              <div className="bg-white rounded-[2.5rem] border border-slate-100 overflow-hidden"
                style={{ boxShadow:'0 20px 50px -10px rgba(79,70,229,0.08)' }}>

                {/* Card brand logos header */}
                <div className="px-8 pt-7 pb-5 border-b border-slate-50 flex items-center justify-between flex-wrap gap-4">
                  <h2 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.25em]">
                    Payment Methods
                  </h2>
                  <div className="flex items-center gap-2">
                    <MastercardIcon /> <DiscoverIcon /> <AmexIcon /> <VisaIcon />
                  </div>
                </div>

                {/* Method tiles (2-column grid) */}
                <div className="px-8 pt-6 pb-2">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {METHODS.map(m => {
                      const active = selected === m.id;
                      return (
                        <button key={m.id} onClick={() => switchMethod(m.id)}
                          className="relative flex items-center gap-3 p-4 rounded-2xl border-2 text-left transition-all duration-300 group overflow-hidden"
                          style={{
                            borderColor: active ? m.accent : '#e2e8f0',
                            background:  active ? m.lightBg  : '#f8fafc',
                            transform:   active ? 'translateY(-2px)' : 'translateY(0)',
                            boxShadow:   active ? `0 8px 24px -6px ${m.accent}35` : 'none',
                          }}>
                          {/* Subtle inner glow when active */}
                          {active && (
                            <div className="absolute inset-0 rounded-2xl pointer-events-none"
                              style={{ background:`radial-gradient(ellipse at 20% 50%,${m.accent}10,transparent 70%)` }} />
                          )}
                          {/* Active dot */}
                          {active && (
                            <span className="absolute top-3 right-3 w-2 h-2 rounded-full"
                              style={{ background: m.accent, boxShadow:`0 0 6px ${m.accent}` }} />
                          )}
                          {m.icon(active)}
                          <div className="relative z-10 min-w-0">
                            <p className="font-black text-sm leading-tight transition-colors duration-200"
                              style={{ color: active ? m.accent : '#334155' }}>
                              {m.label}
                            </p>
                            <p className="text-[10px] font-semibold text-slate-400 leading-tight mt-0.5 truncate">
                              {m.subLabel}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Detail panel — animates on method switch */}
                <div className="px-8 py-7" ref={panelRef}>
                  <div className="mb-5">
                    <h3 className="text-sm font-black text-slate-700 uppercase tracking-wider">
                      {activeMethod?.label} Details
                    </h3>
                    <div className="mt-1 h-0.5 w-10 rounded-full transition-all duration-500"
                      style={{ background: activeMethod?.accent }} />
                  </div>

                  {selected === 'bkash'    && <BkashPanel    transactionId={transactionId} setTransactionId={setTxnId} />}
                  {selected === 'citybank' && <CityBankPanel transactionId={transactionId} setTransactionId={setTxnId} />}
                  {selected === 'card'     && <CardPanel     cardData={cardData}           setCardData={setCardData}   />}
                </div>

                {/* Security strip */}
                <div className="mx-8 mb-7 px-5 py-3.5 rounded-2xl bg-slate-50 border border-slate-100 flex items-center gap-3">
                  <ShieldCheck className="w-5 h-5 text-emerald-500 shrink-0" />
                  <p className="text-[10px] font-black uppercase tracking-[0.12em] text-slate-400">
                    256-Bit SSL Encryption · Transactions Secured by EduTrack
                  </p>
                </div>
              </div>
            </div>

            {/* ──────────── RIGHT: Order Summary ──────────── */}
            <div className="lg:col-span-5">
              <div className="bg-white rounded-[2.5rem] border border-slate-100 p-8 lg:sticky lg:top-28"
                style={{ boxShadow:'0 20px 50px -10px rgba(79,70,229,0.08)' }}>

                <h2 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.25em] mb-6">
                  Order Summary
                </h2>

                {/* Course items */}
                <div className="space-y-4 mb-6">
                  {cartItems.length === 0 && (
                    <p className="text-slate-300 font-bold text-center py-6 text-sm">Cart is empty</p>
                  )}
                  {cartItems.map(item => (
                    <div key={item._id} className="flex items-center gap-3 group">
                      <div className="w-12 h-12 rounded-xl overflow-hidden shrink-0 bg-slate-50 border border-slate-100">
                        <img src={item.thumbnail} alt={item.title}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-black text-slate-800 text-sm leading-tight truncate">{item.title}</p>
                        <p className="text-[10px] text-slate-400 font-semibold mt-0.5 uppercase tracking-wider">{item.category}</p>
                      </div>
                      <p className="font-black text-slate-900 text-sm shrink-0">
                        ৳{(item.discountPrice > 0 ? item.discountPrice : item.price).toLocaleString()}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="h-px bg-slate-50 mb-5" />

                {/* Price breakdown */}
                <div className="space-y-2.5 mb-6 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-400 font-semibold">Subtotal</span>
                    <span className="font-black text-slate-700">৳{total.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400 font-semibold">Platform Fee</span>
                    <span className="font-black text-emerald-500">FREE</span>
                  </div>
                  <div className="h-px bg-slate-50 my-1" />
                  <div className="flex justify-between">
                    <span className="font-black text-slate-900 text-base">Total</span>
                    <span className="font-black text-slate-900 text-2xl tracking-tight">৳{total.toLocaleString()}</span>
                  </div>
                </div>

                {/* Selected method badge */}
                <div className="flex items-center gap-3 bg-slate-50 border border-slate-100 rounded-2xl px-4 py-3 mb-6 transition-all duration-300"
                  style={{ borderColor: `${activeMethod?.accent}30`, background:`${activeMethod?.lightBg}` }}>
                  <span className="w-2 h-2 rounded-full shrink-0 animate-pulse"
                    style={{ background: activeMethod?.accent }} />
                  <p className="text-xs font-black text-slate-600 uppercase tracking-widest">
                    Paying via: <span style={{ color: activeMethod?.accent }}>{activeMethod?.label}</span>
                  </p>
                </div>

                {/* PAY BUTTON */}
                <button
                  onClick={handlePay}
                  disabled={processing || !cartItems.length}
                  className="relative w-full h-16 rounded-2xl font-black text-white text-sm uppercase tracking-widest overflow-hidden pay-btn-shimmer transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed hover:-translate-y-0.5 active:scale-[0.98] active:translate-y-0 flex items-center justify-center gap-3"
                  style={{
                    background: `linear-gradient(135deg, ${activeMethod?.accent || '#4f46e5'} 0%, #4f46e5 100%)`,
                    boxShadow:  processing ? 'none' : `0 16px 32px -8px ${activeMethod?.accent || '#4f46e5'}60`,
                    transition: 'background 0.4s ease, box-shadow 0.4s ease, transform 0.2s ease',
                  }}>
                  {processing ? (
                    <>
                      <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin shrink-0" />
                      <span>Processing…</span>
                    </>
                  ) : (
                    <>
                      <Lock className="w-4 h-4 shrink-0" />
                      <span>Pay ৳{total.toLocaleString()}</span>
                      <ArrowRight className="w-4 h-4 shrink-0 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>

                <p className="text-center text-[10px] text-slate-300 font-bold uppercase tracking-widest mt-4">
                  By proceeding you agree to EduTrack's Terms of Service
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </>
  );
}
