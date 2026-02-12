
import React, { useState, useEffect, useMemo } from 'react';
import { 
  Plus, Search, UserPlus, AlertTriangle, TrendingDown, 
  RefreshCcw, Sparkles, Users, History, Trophy, Lock, 
  ShieldAlert, IdCard, Trash2, X, 
  ArrowDownRight, Building2, UserCheck, Edit3, Link2, ExternalLink, Database, DownloadCloud, UploadCloud,
  CheckCircle, AlertCircle, CloudCheck, ArrowRight, ArrowLeft, UserCircle2, ShieldCheck, Rocket, LogOut,
  UserCog, UserPlus2, LogIn, Users2, ChevronRight, FileText, GraduationCap
} from 'lucide-react';
import { User, Offense, Log, ViewType, AdminUser } from './types';
import { DEPARTMENTS, INITIAL_USERS, STORAGE_KEYS } from './constants';
import { storageService } from './services/storageService';
import { getAIReport } from './services/geminiService';
import Layout from './components/Layout';

// อินเตอร์เฟซสำหรับ Admin
interface AdminRecord {
  name: string;
  pin: string;
}

// --- Dashboard View Component ---
const DashboardView = ({ users, logs, offenses, sortedByScore, onGenerateAI, loadingAI, aiReport, setView }: any) => {
  const lowScoreCount = users.filter((u: any) => u.score < 60).length;
  const totalLogs = logs.length;
  const recentLogs = logs.slice(0, 5);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm flex flex-col justify-between">
          <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mb-6"><Users size={24} /></div>
          <div>
            <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">นักเรียนทั้งหมด</p>
            <h3 className="text-3xl font-black text-slate-900">{users.length} คน</h3>
          </div>
        </div>
        <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm flex flex-col justify-between">
          <div className="w-12 h-12 bg-rose-50 text-rose-600 rounded-2xl flex items-center justify-center mb-6"><AlertTriangle size={24} /></div>
          <div>
            <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">คะแนนวิกฤต (&lt;60)</p>
            <h3 className="text-3xl font-black text-rose-600">{lowScoreCount} คน</h3>
          </div>
        </div>
        <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm flex flex-col justify-between">
          <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mb-6"><History size={24} /></div>
          <div>
            <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">บันทึกความผิด</p>
            <h3 className="text-3xl font-black text-slate-900">{totalLogs} รายการ</h3>
          </div>
        </div>
        <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm flex flex-col justify-between">
          <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center mb-6"><ShieldAlert size={24} /></div>
          <div>
            <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">เกณฑ์ความผิด</p>
            <h3 className="text-3xl font-black text-slate-900">{offenses.length} ข้อ</h3>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-gradient-to-br from-indigo-600 to-indigo-700 p-8 md:p-10 rounded-[3rem] text-white shadow-2xl shadow-indigo-200 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl group-hover:scale-110 transition-transform duration-700"></div>
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <Sparkles className="text-indigo-200" size={24} />
                <h3 className="text-2xl font-black tracking-tight">AI Insights & Report</h3>
              </div>
              <p className="text-indigo-100 font-medium mb-8 max-w-lg">วิเคราะห์พฤติกรรมนักเรียนด้วยระบบ AI อัจฉริยะ เพื่อช่วยในการตัดสินใจและติดตามผลอย่างใกล้ชิด</p>
              
              {aiReport ? (
                <div className="bg-white/10 backdrop-blur-md rounded-3xl p-6 border border-white/10 animate-in fade-in slide-in-from-top-4 duration-500 max-h-60 overflow-y-auto no-scrollbar">
                  <div className="prose prose-invert prose-sm max-w-none">
                    <pre className="whitespace-pre-wrap font-['Plus_Jakarta_Sans','Kanit'] text-white text-sm font-bold leading-relaxed">{aiReport}</pre>
                  </div>
                </div>
              ) : (
                <button 
                  onClick={onGenerateAI}
                  disabled={loadingAI}
                  className="px-10 py-5 bg-white text-indigo-600 rounded-2xl font-black shadow-xl hover:scale-[1.05] active:scale-95 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
                >
                  {loadingAI ? <RefreshCcw size={20} className="animate-spin" /> : <Sparkles size={20} />}
                  {loadingAI ? 'กำลังประมวลผล...' : 'วิเคราะห์ข้อมูลด้วย AI'}
                </button>
              )}
            </div>
          </div>

          <div className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-black text-slate-800 flex items-center gap-2"><History size={20} className="text-indigo-600" /> บันทึกล่าสุด</h3>
              <button onClick={() => setView('logs')} className="text-xs font-black text-indigo-600 hover:underline">ดูทั้งหมด</button>
            </div>
            <div className="space-y-4">
              {recentLogs.length > 0 ? recentLogs.map((log: any) => (
                <div key={log.id} className="flex gap-4 p-4 hover:bg-slate-50 rounded-2xl transition-all border-b border-slate-50 last:border-none">
                  <div className="w-10 h-10 bg-rose-50 text-rose-500 rounded-xl flex items-center justify-center shrink-0 font-black text-[10px]">-{log.penalty}</div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <p className="text-sm font-black text-slate-800">{log.userName}</p>
                      <span className="text-[10px] text-slate-400 font-bold">{new Date(log.timestamp).toLocaleDateString('th-TH')}</span>
                    </div>
                    <p className="text-xs text-slate-500 mt-1 font-medium">{log.offense}</p>
                  </div>
                </div>
              )) : <p className="text-center py-10 text-slate-400 font-bold text-sm">ยังไม่มีบันทึกข้อมูล</p>}
            </div>
          </div>
        </div>

        <div className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm space-y-8">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-black text-slate-800 flex items-center gap-2"><Trophy size={20} className="text-amber-500" /> อันดับคะแนนสูงสุด</h3>
            <button onClick={() => setView('leaderboard')} className="text-xs font-black text-indigo-600 hover:underline">ดูทั้งหมด</button>
          </div>
          <div className="space-y-4">
            {sortedByScore.slice(0, 5).map((user: any, i: number) => (
              <div key={user.id} className="flex items-center gap-4 p-4 hover:bg-slate-50 rounded-2xl transition-all">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-black text-xs ${i === 0 ? 'bg-amber-100 text-amber-600' : 'bg-slate-100 text-slate-500'}`}>{i + 1}</div>
                <div className="flex-1">
                  <p className="text-sm font-black text-slate-800">{user.name}</p>
                  <p className="text-[10px] font-bold text-slate-400 uppercase">{user.department}</p>
                </div>
                <div className="text-sm font-black text-indigo-600">{user.score}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Onboarding / Registration View ---
const OnboardingView = ({ onComplete, onCancel, existingAdmins = [] }: { onComplete: (adminData: AdminRecord) => void, onCancel?: () => void, existingAdmins?: AdminRecord[] }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({ name: '', pin: '', confirmPin: '' });
  const [error, setError] = useState('');

  const nextStep = () => {
    if (step === 2) {
      const trimmedName = formData.name.trim();
      if (!trimmedName) {
        setError('กรุณาระบุชื่อผู้ดูแลระบบ');
        return;
      }
      const foundAdmin = existingAdmins.find(admin => admin.name.toLowerCase() === trimmedName.toLowerCase());
      if (foundAdmin) {
        setError('ชื่อนี้มีอยู่ในระบบแล้ว กรุณาใช้ชื่ออื่น');
        return;
      }
    }
    
    if (step === 3) {
      if (formData.pin.length < 4) {
        setError('รหัสผ่านต้องมีอย่างน้อย 4 หลัก');
        return;
      }
      if (formData.pin !== formData.confirmPin) {
        setError('รหัสผ่านไม่ตรงกัน');
        return;
      }
    }
    setError('');
    setStep(s => s + 1);
  };

  const prevStep = () => setStep(s => s - 1);
  const handleSubmit = () => {
    onComplete({ name: formData.name.trim(), pin: formData.pin });
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6 overflow-hidden font-['Plus_Jakarta_Sans','Kanit']">
      <div className="fixed top-0 -left-20 w-96 h-96 bg-indigo-600/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="fixed bottom-0 -right-20 w-96 h-96 bg-rose-600/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="w-full max-w-lg bg-white/10 backdrop-blur-2xl border border-white/10 rounded-[3rem] p-8 md:p-12 shadow-2xl relative z-10 animate-in fade-in zoom-in duration-700">
        <div className="flex justify-between items-center mb-10">
          <div className="flex gap-2 flex-1">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${i <= step ? 'bg-indigo-500 shadow-[0_0_15px_rgba(99,102,241,0.5)]' : 'bg-white/10'}`}></div>
            ))}
          </div>
          {onCancel && (
            <button type="button" onClick={onCancel} className="ml-4 text-slate-400 hover:text-white transition-colors">
              <X size={20} />
            </button>
          )}
        </div>

        {step === 1 && (
          <div className="text-center space-y-6 animate-in slide-in-from-right-10 duration-500">
            <div className="w-24 h-24 bg-indigo-600 rounded-[2rem] mx-auto flex items-center justify-center shadow-2xl shadow-indigo-500/30 animate-float">
              <Rocket size={48} className="text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-black text-white tracking-tight">ลงทะเบียนผู้ดูแล</h1>
              <p className="text-slate-400 font-medium mt-3 leading-relaxed">สร้างบัญชีผู้ดูแลเพื่อเริ่มต้นการจัดการ <br/>และติดตามคะแนนความประพฤติ</p>
            </div>
            <button type="button" onClick={nextStep} className="w-full py-5 bg-white text-slate-900 rounded-3xl font-black text-lg hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2 group">
              เริ่มต้น <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6 animate-in slide-in-from-right-10 duration-500">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-16 h-16 bg-indigo-500/20 rounded-2xl flex items-center justify-center"><UserCircle2 className="text-indigo-400" size={32} /></div>
              <div>
                <h2 className="text-2xl font-black text-white">ชื่อผู้ดูแล</h2>
                <p className="text-slate-400 text-sm">กำหนดชื่อของคุณที่ต้องการแสดงในระบบ</p>
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-indigo-400 uppercase tracking-widest ml-1">ชื่อผู้ใช้งาน</label>
              <input 
                type="text" 
                placeholder="ชื่อของคุณ..."
                className={`w-full px-6 py-5 bg-white/5 border rounded-3xl text-white font-bold focus:bg-white/10 transition-all outline-none ${error ? 'border-rose-500/50' : 'border-white/10 focus:border-indigo-500/50'}`}
                value={formData.name}
                onChange={e => {
                  setFormData({...formData, name: e.target.value});
                  if (error) setError('');
                }}
                autoFocus
              />
            </div>
            {error && <p className="text-rose-400 text-xs font-black flex items-center gap-2 px-2 animate-pulse"><AlertCircle size={14} /> {error}</p>}
            <div className="flex gap-4 pt-4">
              <button type="button" onClick={prevStep} className="flex-1 py-4 bg-white/5 text-white rounded-2xl font-black hover:bg-white/10 transition-all">กลับ</button>
              <button type="button" onClick={nextStep} className="flex-[2] py-4 bg-indigo-600 text-white rounded-2xl font-black shadow-xl shadow-indigo-500/20 hover:scale-[1.02] active:scale-95 transition-all">ถัดไป</button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6 animate-in slide-in-from-right-10 duration-500">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-16 h-16 bg-emerald-500/20 rounded-2xl flex items-center justify-center">
                <ShieldCheck className="text-emerald-400" size={32} />
              </div>
              <div>
                <h2 className="text-2xl font-black text-white">กำหนดรหัส PIN</h2>
                <p className="text-slate-400 text-sm">กำหนดรหัส 6 หลักสำหรับเข้าใช้งาน</p>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-4">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-emerald-400 uppercase tracking-widest ml-1">ใส่รหัส PIN</label>
                <input 
                  type="password" 
                  inputMode="numeric"
                  placeholder="••••••"
                  className="w-full px-6 py-5 bg-white/5 border border-white/10 rounded-3xl text-white font-bold text-center text-2xl tracking-[1em] focus:border-indigo-500/50 transition-all outline-none"
                  value={formData.pin}
                  onChange={e => setFormData({...formData, pin: e.target.value.replace(/\D/g, '').slice(0, 6)})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-emerald-400 uppercase tracking-widest ml-1">ยืนยัน PIN อีกครั้ง</label>
                <input 
                  type="password" 
                  inputMode="numeric"
                  placeholder="••••••"
                  className="w-full px-6 py-5 bg-white/5 border border-white/10 rounded-3xl text-white font-bold text-center text-2xl tracking-[1em] focus:border-indigo-500/50 transition-all outline-none"
                  value={formData.confirmPin}
                  onChange={e => setFormData({...formData, confirmPin: e.target.value.replace(/\D/g, '').slice(0, 6)})}
                />
              </div>
            </div>
            {error && <p className="text-rose-400 text-xs font-black flex items-center gap-2 px-2"><AlertCircle size={14} /> {error}</p>}
            <div className="flex gap-4 pt-4">
              <button type="button" onClick={prevStep} className="flex-1 py-4 bg-white/5 text-white rounded-2xl font-black hover:bg-white/10 transition-all">กลับ</button>
              <button type="button" onClick={nextStep} className="flex-[2] py-4 bg-emerald-600 text-white rounded-2xl font-black shadow-xl transition-all hover:scale-[1.02]">
                ถัดไป
              </button>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="text-center space-y-8 animate-in slide-in-from-right-10 duration-500">
            <div className="w-24 h-24 bg-indigo-500/20 rounded-full mx-auto flex items-center justify-center border-4 border-indigo-500/50">
              <CheckCircle size={54} className="text-indigo-400" />
            </div>
            <div>
              <h2 className="text-3xl font-black text-white">ลงทะเบียนสำเร็จ!</h2>
              <p className="text-slate-400 mt-4 leading-relaxed">บัญชีผู้ดูแล {formData.name} พร้อมใช้งานแล้ว</p>
            </div>
            <button type="button" onClick={handleSubmit} className="w-full py-5 bg-indigo-600 text-white rounded-3xl font-black text-lg shadow-2xl shadow-indigo-600/30 hover:scale-[1.05] active:scale-95 transition-all">
              เข้าสู่ระบบทันที
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

// --- Account Selection View ---
const AccountSelectorView = ({ admins, onSelect, onAddNew }: any) => {
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6 overflow-hidden font-['Plus_Jakarta_Sans','Kanit']">
      <div className="fixed top-0 -left-20 w-96 h-96 bg-indigo-600/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="fixed bottom-0 -right-20 w-96 h-96 bg-rose-600/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="w-full max-w-lg bg-white/10 backdrop-blur-2xl border border-white/10 rounded-[3rem] p-10 shadow-2xl relative z-10 animate-in fade-in zoom-in duration-700">
        <div className="text-center mb-10">
          <div className="w-20 h-20 bg-indigo-600 rounded-[2rem] mx-auto flex items-center justify-center mb-6 shadow-xl shadow-indigo-500/20">
            <ShieldAlert className="text-white" size={40} />
          </div>
          <h1 className="text-3xl font-black text-white tracking-tight">เลือกผู้ดูแลระบบ</h1>
          <p className="text-slate-400 font-bold text-sm mt-3 uppercase tracking-widest text-center">Pattaya Technical College</p>
        </div>

        <div className="space-y-4 max-h-[400px] overflow-y-auto no-scrollbar pr-1">
          {admins.map((admin: any) => (
            <div key={admin.name} className="animate-in fade-in slide-in-from-bottom-4">
              <button 
                type="button"
                onClick={() => onSelect(admin)}
                className="w-full flex items-center justify-between p-6 bg-white/5 border border-white/10 rounded-[2rem] hover:bg-white/10 hover:border-indigo-500/50 transition-all duration-300 group"
              >
                <div className="flex items-center gap-5">
                  <div className="w-14 h-14 bg-indigo-500/20 rounded-2xl flex items-center justify-center group-hover:bg-indigo-500 transition-colors">
                    <UserCircle2 className="text-indigo-400 group-hover:text-white" size={28} />
                  </div>
                  <div className="text-left">
                    <p className="font-black text-white text-lg">{admin.name}</p>
                    <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">Administrator</p>
                  </div>
                </div>
                <ChevronRight className="text-slate-600 group-hover:text-white transition-colors" />
              </button>
            </div>
          ))}

          <button 
            type="button"
            onClick={onAddNew}
            className="w-full flex items-center gap-5 p-6 bg-indigo-600 text-white rounded-[2rem] hover:bg-indigo-700 shadow-xl shadow-indigo-600/20 transition-all active:scale-95"
          >
            <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center">
              <Plus size={28} />
            </div>
            <div className="text-left">
              <p className="font-black text-lg">เพิ่มผู้ดูแลใหม่</p>
              <p className="text-[10px] font-black text-white/70 uppercase tracking-widest">ลงทะเบียนเพื่อเริ่มจัดการ</p>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};

// --- Login View Component ---
const LoginView = ({ loginForm, setLoginForm, handleLogin, loginError, adminName, onBack }: any) => {
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6 overflow-hidden font-['Plus_Jakarta_Sans','Kanit']">
      <div className="fixed top-0 -left-20 w-96 h-96 bg-indigo-600/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="fixed bottom-0 -right-20 w-96 h-96 bg-rose-600/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="w-full max-w-lg bg-white/10 backdrop-blur-2xl border border-white/10 rounded-[3rem] p-10 shadow-2xl relative z-10 animate-in fade-in zoom-in duration-700">
        <button 
          onClick={onBack}
          className="absolute left-8 top-8 text-slate-400 hover:text-white transition-colors"
        >
          <ArrowLeft size={24} />
        </button>

        <div className="text-center mb-10">
          <div className="w-24 h-24 bg-indigo-600 rounded-[2.5rem] mx-auto flex items-center justify-center mb-6 shadow-2xl shadow-indigo-500/20">
            <Lock size={40} className="text-white" />
          </div>
          <h1 className="text-3xl font-black text-white tracking-tight">ยืนยันตัวตน</h1>
          <p className="text-indigo-400 font-bold text-sm mt-3 uppercase tracking-widest">{adminName}</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">รหัส PIN 6 หลัก</label>
            <input 
              type="password" 
              inputMode="numeric"
              autoFocus
              className="w-full px-6 py-5 bg-white/5 border border-white/10 rounded-3xl text-slate-900 font-bold text-center text-2xl tracking-[1em] focus:border-indigo-500/50 transition-all outline-none"
              placeholder="••••••"
              value={loginForm.password}
              onChange={e => setLoginForm({ ...loginForm, password: e.target.value.replace(/\D/g, '').slice(0, 6) })}
            />
          </div>
          
          {loginError && (
            <p className="text-rose-400 text-xs font-black flex items-center gap-2 px-2 animate-pulse">
              <AlertCircle size={14} /> {loginError}
            </p>
          )}

          <button 
            type="submit" 
            className="w-full py-5 bg-indigo-600 text-white rounded-3xl font-black text-lg shadow-2xl shadow-indigo-600/30 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2"
          >
            เข้าสู่ระบบ <LogIn size={20} />
          </button>
        </form>
      </div>
    </div>
  );
};

// --- Settings View Component ---
const SettingsView = ({ scriptUrl, onSaveUrl, onFetchData, isSyncing, onResetSystem }: any) => {
  const [url, setUrl] = useState(scriptUrl);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="bg-white p-8 md:p-10 rounded-[3rem] border border-slate-100 shadow-sm space-y-8">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center">
            <Building2 size={28} />
          </div>
          <div>
            <h3 className="text-xl font-black text-slate-800">เชื่อมต่อ Google Sheets</h3>
            <p className="text-sm text-slate-400 font-bold uppercase tracking-tight">Sync data with your spreadsheet</p>
          </div>
        </div>

        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Google Apps Script Web App URL</label>
            <div className="flex flex-col md:flex-row gap-3">
              <input 
                type="text" 
                className="flex-1 px-6 py-4 bg-slate-50 border-none rounded-2xl font-bold text-sm text-slate-900 focus:ring-2 ring-indigo-500/20 transition-all"
                placeholder="https://script.google.com/macros/s/.../exec"
                value={url}
                onChange={e => setUrl(e.target.value)}
              />
              <button 
                onClick={() => onSaveUrl(url)}
                className="px-8 py-4 bg-slate-900 text-white rounded-2xl font-black text-sm flex items-center justify-center gap-2 shadow-lg"
              >
                <Database size={18} /> บันทึก URL
              </button>
            </div>
            {scriptUrl && <p className="text-[10px] text-emerald-500 font-black flex items-center gap-1 mt-1"><CheckCircle size={12} /> เชื่อมต่อกับ URL แล้ว</p>}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button 
              onClick={onFetchData}
              disabled={isSyncing || !scriptUrl}
              className="p-8 bg-indigo-50 text-indigo-600 rounded-[2.5rem] border border-indigo-100 flex flex-col items-center gap-4 hover:bg-indigo-100 transition-all disabled:opacity-50 group"
            >
              <div className={`w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform ${isSyncing ? 'animate-spin' : ''}`}>
                <RefreshCcw size={32} />
              </div>
              <div className="text-center">
                <p className="font-black text-lg">ดึงข้อมูลนักเรียน</p>
                <p className="text-[10px] font-bold uppercase tracking-widest opacity-60">Fetch from Sheets</p>
              </div>
            </button>

            <div className="p-8 bg-slate-50 text-slate-600 rounded-[2.5rem] border border-slate-100 flex flex-col items-center gap-4">
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-lg">
                <CloudCheck size={32} className="text-emerald-500" />
              </div>
              <div className="text-center">
                <p className="font-black text-lg">ระบบซิงค์อัตโนมัติ</p>
                <p className="text-[10px] font-bold uppercase tracking-widest opacity-60">Active Connection</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm space-y-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-slate-100 text-slate-600 rounded-2xl flex items-center justify-center">
            <Database size={24} />
          </div>
          <h4 className="font-black text-slate-800">จัดการข้อมูลระบบ</h4>
        </div>
        <p className="text-sm text-slate-500 font-medium text-center">ล้างข้อมูลทั้งหมดในเครื่อง (LocalStorage) และรีเซ็ตแอปพลิเคชัน</p>
        <button 
          onClick={onResetSystem}
          className="w-full py-4 bg-slate-900 text-white rounded-2xl font-black text-sm hover:bg-slate-800 transition-all flex items-center justify-center gap-2 shadow-lg"
        >
          <RefreshCcw size={18} /> ล้างข้อมูลและเริ่มใหม่
        </button>
      </div>
    </div>
  );
};

// --- App Root Component ---
const App: React.FC = () => {
  const [adminList, setAdminList] = useState<AdminRecord[]>([]);
  const [selectedAdmin, setSelectedAdmin] = useState<AdminRecord | null>(null);
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [auth, setAuth] = useState<AdminUser>({ username: '', isLoggedIn: false });
  const [view, setView] = useState<ViewType>('dashboard');
  const [users, setUsers] = useState<User[]>([]);
  const [offenses, setOffenses] = useState<Offense[]>([]);
  const [logs, setLogs] = useState<Log[]>([]);
  const [loadingAI, setLoadingAI] = useState(false);
  const [aiReport, setAiReport] = useState<string | null>(null);
  const [scriptUrl, setScriptUrl] = useState(storageService.getScriptUrl());
  const [isSyncing, setIsSyncing] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [loginForm, setLoginForm] = useState({ password: '' });
  const [loginError, setLoginError] = useState('');

  // Modals
  const [showAddUser, setShowAddUser] = useState(false);
  const [showPenaltyModal, setShowPenaltyModal] = useState(false);
  const [showAddOffenseModal, setShowAddOffenseModal] = useState(false);

  // Forms
  const [newUser, setNewUser] = useState<Partial<User>>({ studentId: '', name: '', score: 100, department: DEPARTMENTS[0], level: 'ปวช.', year: 1 });
  const [penaltyForm, setPenaltyForm] = useState({ userId: '', offenseId: '', customDescription: '', customPenalty: 5 });
  const [newOffense, setNewOffense] = useState({ description: '', penalty: 5 });

  useEffect(() => {
    const savedAdmins = localStorage.getItem(STORAGE_KEYS.ADMINS);
    if (savedAdmins) {
      const admins = JSON.parse(savedAdmins);
      setAdminList(admins);
      const currentSession = localStorage.getItem(STORAGE_KEYS.SESSION);
      if (currentSession) {
        const active = admins.find((a: any) => a.name === currentSession);
        if (active) {
          setAuth({ username: active.name, isLoggedIn: true });
          setSelectedAdmin(active);
        }
      }
    }
    setUsers(storageService.getUsers());
    setOffenses(storageService.getOffenses());
    setLogs(storageService.getLogs());
  }, []);

  useEffect(() => {
    if (adminList.length > 0) {
      localStorage.setItem(STORAGE_KEYS.ADMINS, JSON.stringify(adminList));
    }
  }, [adminList]);

  const handleOnboardingComplete = (data: AdminRecord) => {
    setAdminList(prev => [...prev.filter(a => a.name !== data.name), data]);
    localStorage.setItem(STORAGE_KEYS.SESSION, data.name);
    setAuth({ username: data.name, isLoggedIn: true });
    setSelectedAdmin(data);
    setIsAddingNew(false);
    if (users.length === 0) {
      setUsers(INITIAL_USERS);
      storageService.saveUsers(INITIAL_USERS);
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginForm.password === selectedAdmin?.pin) {
      setAuth({ username: selectedAdmin.name, isLoggedIn: true });
      localStorage.setItem(STORAGE_KEYS.SESSION, selectedAdmin.name);
      setLoginForm({ password: '' });
      setLoginError('');
    } else {
      setLoginError('รหัส PIN ไม่ถูกต้อง');
    }
  };

  const confirmLogout = () => {
    setAuth({ username: '', isLoggedIn: false });
    localStorage.removeItem(STORAGE_KEYS.SESSION);
    setShowLogoutModal(false);
    setView('dashboard');
  };

  const handleSwitchAccount = () => {
    setAuth({ username: '', isLoggedIn: false });
    localStorage.removeItem(STORAGE_KEYS.SESSION);
    setSelectedAdmin(null);
    setShowLogoutModal(false);
  };

  const handleResetSystem = () => {
    if (confirm('ยืนยันการล้างข้อมูลและเริ่มใหม่?')) {
      localStorage.clear();
      window.location.reload();
    }
  };

  const handleRecordPenalty = (e: any) => {
    e.preventDefault();
    const user = users.find(u => u.id === penaltyForm.userId);
    let penalty = 0;
    let desc = "";

    if (penaltyForm.offenseId === 'custom') {
      penalty = Number(penaltyForm.customPenalty);
      desc = penaltyForm.customDescription || "อื่นๆ";
    } else {
      const off = offenses.find(o => o.id === penaltyForm.offenseId);
      penalty = off?.penalty || 0;
      desc = off?.description || "";
    }

    if (user) {
      const newScore = Math.max(0, user.score - penalty);
      const log: Log = {
        id: "L"+Date.now(),
        timestamp: new Date().toISOString(),
        userId: user.id,
        userName: user.name,
        offense: desc,
        penalty: penalty,
        remainingScore: newScore
      };
      
      const updatedUsers = users.map(u => u.id === user.id ? {...u, score: newScore} : u);
      setUsers(updatedUsers);
      storageService.saveUsers(updatedUsers);
      setLogs([log, ...logs]);
      storageService.saveLog(log, user);
      setShowPenaltyModal(false);
      setPenaltyForm({ userId: '', offenseId: '', customDescription: '', customPenalty: 5 });
    }
  };

  const handleAddUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUser.name || !newUser.studentId) return;
    const student: User = {
      id: 'u' + Date.now(),
      studentId: newUser.studentId || '',
      name: newUser.name || '',
      score: 100,
      department: newUser.department || DEPARTMENTS[0],
      level: newUser.level as any || 'ปวช.',
      year: Number(newUser.year) || 1
    };
    const updated = [...users, student];
    setUsers(updated);
    storageService.saveUsers(updated);
    setShowAddUser(false);
    setNewUser({ studentId: '', name: '', score: 100, department: DEPARTMENTS[0], level: 'ปวช.', year: 1 });
  };

  const handleAddOffense = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newOffense.description) return;
    const off: Offense = { id: 'o' + Date.now(), description: newOffense.description, penalty: newOffense.penalty };
    const updated = [...offenses, off];
    setOffenses(updated);
    storageService.saveOffenses(updated);
    setShowAddOffenseModal(false);
    setNewOffense({ description: '', penalty: 5 });
  };

  const filteredUsers = useMemo(() => users.filter(u => 
    (u.name.toLowerCase().includes(searchQuery.toLowerCase()) || u.studentId.includes(searchQuery))
  ), [users, searchQuery]);

  const sortedByScore = useMemo(() => [...users].sort((a,b) => b.score - a.score), [users]);

  if (adminList.length === 0 || isAddingNew) {
    return <OnboardingView onComplete={handleOnboardingComplete} onCancel={adminList.length > 0 ? () => setIsAddingNew(false) : undefined} existingAdmins={adminList} />;
  }

  if (!selectedAdmin) {
    return <AccountSelectorView admins={adminList} onSelect={setSelectedAdmin} onAddNew={() => setIsAddingNew(true)} />;
  }

  if (!auth.isLoggedIn) {
    return <LoginView loginForm={loginForm} setLoginForm={setLoginForm} handleLogin={handleLogin} loginError={loginError} adminName={selectedAdmin.name} onBack={() => setSelectedAdmin(null)} />;
  }

  return (
    <Layout activeView={view} setActiveView={setView} adminName={auth.username} onLogout={() => setShowLogoutModal(true)}>
      {view === 'dashboard' && <DashboardView users={users} logs={logs} offenses={offenses} sortedByScore={sortedByScore} onGenerateAI={async () => {setLoadingAI(true); const r = await getAIReport(logs, users); setAiReport(r); setLoadingAI(false);}} loadingAI={loadingAI} aiReport={aiReport} setView={setView} />}
      
      {view === 'users' && (
        <div className="space-y-8">
          <div className="flex flex-col md:flex-row gap-4 items-center">
             <div className="relative flex-1 w-full"><Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} /><input type="text" placeholder="ค้นหาชื่อ/รหัส..." className="w-full pl-12 pr-4 py-4 bg-white border border-slate-100 rounded-2xl shadow-sm font-bold text-sm text-slate-900" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} /></div>
             <button type="button" onClick={() => setShowAddUser(true)} className="px-6 py-4 bg-indigo-600 text-white rounded-2xl font-black text-sm flex items-center gap-2 shadow-lg"><UserPlus size={18} /> ลงทะเบียน</button>
             <button type="button" onClick={() => setShowPenaltyModal(true)} className="px-6 py-4 bg-rose-600 text-white rounded-2xl font-black text-sm flex items-center gap-2 shadow-lg"><AlertTriangle size={18} /> หักคะแนน</button>
          </div>
          <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm overflow-x-auto">
             <table className="w-full text-left min-w-[600px]">
                <thead className="bg-slate-50 border-b border-slate-100">
                   <tr><th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Student</th><th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Department</th><th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Score</th><th className="px-8 py-5 text-right"></th></tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                   {filteredUsers.map(user => (
                     <tr key={user.id} className="hover:bg-slate-50 transition-colors">
                        <td className="px-8 py-5"><div><p className="font-black text-slate-800 text-sm">{user.name}</p><p className="text-[10px] font-bold text-slate-400 uppercase">ID: {user.studentId} • {user.level} {user.year}</p></div></td>
                        <td className="px-8 py-5 text-center"><span className="text-xs font-bold text-slate-600 bg-slate-100 px-3 py-1 rounded-lg">{user.department}</span></td>
                        <td className="px-8 py-5 text-center"><span className={`text-lg font-black ${user.score < 50 ? 'text-rose-600' : 'text-indigo-600'}`}>{user.score}</span></td>
                        <td className="px-8 py-5 text-right"><button onClick={() => {if(confirm('ลบนักเรียนคนนี้?')){setUsers(users.filter(x => x.id !== user.id))}}} className="text-slate-300 hover:text-rose-500 transition-colors"><Trash2 size={18} /></button></td>
                     </tr>
                   ))}
                </tbody>
             </table>
          </div>
        </div>
      )}

      {view === 'leaderboard' && (
        <div className="max-w-4xl mx-auto space-y-4">
          {sortedByScore.map((u, i) => (
            <div key={u.id} className={`flex items-center gap-6 p-6 rounded-[2rem] bg-white border border-slate-100 shadow-sm ${i === 0 ? 'ring-2 ring-indigo-500' : ''}`}>
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-black ${i === 0 ? 'bg-amber-100 text-amber-600' : 'bg-slate-100 text-slate-500'}`}>{i+1}</div>
              <div className="flex-1">
                <p className="font-black text-slate-800">{u.name}</p>
                <p className="text-[10px] font-bold uppercase text-slate-400">{u.department}</p>
              </div>
              <div className="text-xl font-black text-indigo-600">{u.score}</div>
            </div>
          ))}
        </div>
      )}
      
      {view === 'settings' && <SettingsView scriptUrl={scriptUrl} onSaveUrl={(u: string) => {storageService.saveScriptUrl(u); setScriptUrl(u); alert('บันทึก URL สำเร็จ');}} onFetchData={async () => {setIsSyncing(true); const u = await storageService.fetchUsersFromSheet(); if(u) setUsers(u); setIsSyncing(false);}} isSyncing={isSyncing} onResetSystem={handleResetSystem} />}
      
      {view === 'logs' && (
        <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm space-y-6">
           <h3 className="text-lg font-black text-slate-800 flex items-center gap-2"><History size={20} className="text-indigo-600" /> ประวัติการทำผิดระเบียบ</h3>
           <div className="space-y-4">
              {logs.length > 0 ? logs.map(log => (
                <div key={log.id} className="flex gap-4 p-4 hover:bg-slate-50 rounded-2xl transition-all border-b border-slate-50 last:border-none">
                   <div className="w-10 h-10 bg-rose-50 text-rose-500 rounded-xl flex items-center justify-center shrink-0 font-black text-[10px]">-{log.penalty}</div>
                   <div className="flex-1">
                      <div className="flex justify-between items-start"><p className="text-sm font-black text-slate-800">{log.userName}</p><span className="text-[10px] text-slate-400 font-bold">{new Date(log.timestamp).toLocaleString('th-TH')}</span></div>
                      <p className="text-xs text-slate-500 mt-1 font-medium">{log.offense}</p>
                   </div>
                </div>
              )) : <p className="text-center py-10 text-slate-400 font-bold">ยังไม่มีประวัติการหักคะแนน</p>}
           </div>
        </div>
      )}

      {view === 'offenses' && (
        <div className="space-y-8">
          <div className="flex justify-between items-center bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
            <h3 className="text-xl font-black text-slate-800 flex items-center gap-2"><ShieldAlert size={24} className="text-indigo-600" /> เกณฑ์คะแนนความผิด</h3>
            <button onClick={() => setShowAddOffenseModal(true)} className="px-6 py-4 bg-indigo-600 text-white rounded-2xl font-black text-sm flex items-center gap-2 shadow-lg shadow-indigo-100">
              <Plus size={18} /> เพิ่มฐานความผิดใหม่
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {offenses.map(o => (
              <div key={o.id} className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm group relative">
                <div className="w-10 h-10 bg-rose-50 text-rose-600 rounded-xl flex items-center justify-center mb-4 font-black">-{o.penalty}</div>
                <h4 className="font-black text-slate-800 mb-2">{o.description}</h4>
                <button onClick={() => setOffenses(offenses.filter(x => x.id !== o.id))} className="absolute top-4 right-4 text-slate-200 hover:text-rose-500 opacity-0 group-hover:opacity-100 transition-all"><Trash2 size={16} /></button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Logout Modal */}
      {showLogoutModal && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-md z-[200] flex items-center justify-center p-6 animate-in fade-in">
          <div className="bg-white w-full max-w-sm rounded-[3rem] p-10 shadow-2xl text-center space-y-6 animate-in zoom-in duration-300">
            <div className="w-20 h-20 bg-indigo-50 text-indigo-600 rounded-[2.5rem] mx-auto flex items-center justify-center shadow-inner"><RefreshCcw size={40} /></div>
            <h3 className="text-2xl font-black text-slate-900 tracking-tight">คุณต้องการทำอะไร?</h3>
            <div className="flex flex-col gap-3">
              <button onClick={confirmLogout} className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-black shadow-lg">ออกจากระบบ</button>
              <button onClick={handleSwitchAccount} className="w-full py-4 bg-emerald-600 text-white rounded-2xl font-black shadow-lg">สลับผู้ดูแล</button>
              <button onClick={() => setShowLogoutModal(false)} className="w-full py-4 bg-slate-50 text-slate-400 rounded-2xl font-black">ยกเลิก</button>
            </div>
          </div>
        </div>
      )}

      {/* Add User Modal */}
      {showAddUser && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100] flex items-center justify-center p-6 animate-in fade-in">
           <div className="bg-white w-full max-w-md rounded-[2.5rem] p-10 shadow-2xl space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-2xl font-black text-indigo-600">ลงทะเบียนนักเรียน</h3>
                <button onClick={() => setShowAddUser(false)} className="text-slate-400"><X size={24} /></button>
              </div>
              <form onSubmit={handleAddUser} className="space-y-4">
                 <input required type="text" placeholder="รหัสนักเรียน" className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl font-bold text-slate-900" value={newUser.studentId} onChange={e => setNewUser({...newUser, studentId: e.target.value})} />
                 <input required type="text" placeholder="ชื่อ-นามสกุล" className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl font-bold text-slate-900" value={newUser.name} onChange={e => setNewUser({...newUser, name: e.target.value})} />
                 <div className="grid grid-cols-2 gap-4">
                   <select className="w-full px-4 py-4 bg-slate-50 border-none rounded-2xl font-bold text-slate-900" value={newUser.level} onChange={e => setNewUser({...newUser, level: e.target.value as any})}>
                     <option value="ปวช." className="text-slate-900">ปวช.</option>
                     <option value="ปวส." className="text-slate-900">ปวส.</option>
                   </select>
                   <select className="w-full px-4 py-4 bg-slate-50 border-none rounded-2xl font-bold text-slate-900" value={newUser.year} onChange={e => setNewUser({...newUser, year: Number(e.target.value)})}>
                     <option value="1" className="text-slate-900">ชั้นปีที่ 1</option>
                     <option value="2" className="text-slate-900">ชั้นปีที่ 2</option>
                     <option value="3" className="text-slate-900">ชั้นปีที่ 3</option>
                   </select>
                 </div>
                 <select className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl font-bold text-slate-900" value={newUser.department} onChange={e => setNewUser({...newUser, department: e.target.value})}>
                   {DEPARTMENTS.map(d => <option key={d} value={d} className="text-slate-900">{d}</option>)}
                 </select>
                 <button type="submit" className="w-full py-5 bg-indigo-600 text-white rounded-2xl font-black text-lg shadow-xl">บันทึกข้อมูล</button>
              </form>
           </div>
        </div>
      )}

      {/* Record Penalty Modal */}
      {showPenaltyModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100] flex items-center justify-center p-6 animate-in fade-in">
           <div className="bg-white w-full max-w-md rounded-[2.5rem] p-10 shadow-2xl overflow-y-auto max-h-[90vh] no-scrollbar">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-black text-rose-600">หักคะแนนความผิด</h3>
                <button onClick={() => setShowPenaltyModal(false)} className="text-slate-400"><X size={24} /></button>
              </div>
              <form onSubmit={handleRecordPenalty} className="space-y-4">
                 <select required className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl font-bold text-slate-900" value={penaltyForm.userId} onChange={e => setPenaltyForm({...penaltyForm, userId: e.target.value})}>
                   <option value="" className="text-slate-400">-- เลือกนักเรียน --</option>
                   {users.map(u => <option key={u.id} value={u.id} className="text-slate-900">[{u.studentId}] {u.name}</option>)}
                 </select>
                 <select required className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl font-bold text-slate-900" value={penaltyForm.offenseId} onChange={e => setPenaltyForm({...penaltyForm, offenseId: e.target.value})}>
                   <option value="" className="text-slate-400">-- เลือกฐานความผิด --</option>
                   {offenses.map(o => <option key={o.id} value={o.id} className="text-slate-900">{o.description} (-{o.penalty})</option>)}
                   <option value="custom" className="text-slate-900 font-bold">✨ อื่นๆ (ระบุเอง)</option>
                 </select>
                 {penaltyForm.offenseId === 'custom' && (
                   <div className="p-5 bg-indigo-50 rounded-2xl space-y-3 animate-in slide-in-from-top-2">
                     <input required type="text" placeholder="ระบุความผิดที่นี่..." className="w-full px-4 py-3 bg-white border-none rounded-xl text-sm font-bold text-slate-900" value={penaltyForm.customDescription} onChange={e => setPenaltyForm({...penaltyForm, customDescription: e.target.value})} />
                     <input required type="number" placeholder="คะแนนที่หัก" className="w-full px-4 py-3 bg-white border-none rounded-xl text-sm font-black text-rose-600" value={penaltyForm.customPenalty} onChange={e => setPenaltyForm({...penaltyForm, customPenalty: Number(e.target.value)})} />
                   </div>
                 )}
                 <button type="submit" className="w-full py-5 bg-rose-600 text-white rounded-2xl font-black text-lg shadow-xl">ยืนยันการหักคะแนน</button>
              </form>
           </div>
        </div>
      )}

      {/* Add Offense Modal */}
      {showAddOffenseModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100] flex items-center justify-center p-6 animate-in fade-in">
           <div className="bg-white w-full max-w-md rounded-[2.5rem] p-10 shadow-2xl space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-2xl font-black text-indigo-600">เพิ่มเกณฑ์โทษ</h3>
                <button onClick={() => setShowAddOffenseModal(false)} className="text-slate-400"><X size={24} /></button>
              </div>
              <form onSubmit={handleAddOffense} className="space-y-4">
                 <input required type="text" placeholder="ชื่อฐานความผิด" className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl font-bold text-slate-900" value={newOffense.description} onChange={e => setNewOffense({...newOffense, description: e.target.value})} />
                 <div className="relative">
                   <input required type="number" placeholder="คะแนนมาตรฐาน" className="w-full px-12 py-4 bg-slate-50 border-none rounded-2xl font-black text-2xl text-rose-600 text-center" value={newOffense.penalty} onChange={e => setNewOffense({...newOffense, penalty: Number(e.target.value)})} />
                   <div className="absolute left-6 top-1/2 -translate-y-1/2 text-rose-600 font-bold">-</div>
                 </div>
                 <button type="submit" className="w-full py-5 bg-indigo-600 text-white rounded-2xl font-black text-lg shadow-xl">บันทึกเกณฑ์โทษ</button>
              </form>
           </div>
        </div>
      )}
    </Layout>
  );
};

export default App;
