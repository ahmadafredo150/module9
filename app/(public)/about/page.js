import teamData from '@/data/team.json';
import Link from 'next/link';
import { Users, Target, Rocket } from 'lucide-react';

export const metadata = {
  title: 'Tentang Kami | TechNova',
};

export default function About() {
  return (
    <div className="pt-8 max-w-5xl mx-auto">
      {/* Hero Section About */}
      <div className="text-center mb-16 relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl -z-10"></div>
        <h1 className="text-4xl md:text-6xl font-extrabold mb-6 text-slate-900 dark:text-white tracking-tight">
          Membangun Solusi,<br/>Bukan Sekadar Kode.
        </h1>
        <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto leading-relaxed">
          Didirikan pada tahun 2024, TechNova lahir dari keyakinan bahwa teknologi harus menyederhanakan kompleksitas. Kami bersemangat mendigitalkan bisnis Anda dengan standar tertinggi.
        </p>
      </div>

      {/* Nilai Inti */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
        <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 text-center">
          <div className="w-14 h-14 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-2xl flex items-center justify-center mx-auto mb-6"><Target size={28} /></div>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Visi Kami</h3>
          <p className="text-slate-500 dark:text-slate-400">Menjadi pelopor solusi digital yang paling diandalkan oleh perusahaan modern di seluruh dunia.</p>
        </div>
        <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 text-center">
          <div className="w-14 h-14 bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-500 rounded-2xl flex items-center justify-center mx-auto mb-6"><Rocket size={28} /></div>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Inovasi Cepat</h3>
          <p className="text-slate-500 dark:text-slate-400">Kami mengadopsi teknologi terbaru seperti Next.js dan Supabase untuk memberikan hasil secepat kilat.</p>
        </div>
        <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 text-center">
          <div className="w-14 h-14 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-2xl flex items-center justify-center mx-auto mb-6"><Users size={28} /></div>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Fokus Pelanggan</h3>
          <p className="text-slate-500 dark:text-slate-400">Keberhasilan Anda adalah metrik utama kami. Kami mendengarkan dan beradaptasi dengan kebutuhan Anda.</p>
        </div>
      </div>

      {/* Tim Kami */}
      <div className="mb-8 flex items-center gap-4">
        <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">Meet the Minds</h2>
        <div className="h-px bg-slate-200 dark:bg-slate-800 flex-grow"></div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-4">
        {teamData.map((member) => (
          <div key={member.id} className="group bg-white dark:bg-slate-900 p-8 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 hover:shadow-xl hover:border-indigo-100 dark:hover:border-indigo-900/50 transition-all duration-300 hover:-translate-y-1 text-center">
            <div className="w-24 h-24 bg-gradient-to-br from-indigo-100 to-violet-100 dark:from-indigo-900/50 dark:to-violet-900/50 text-indigo-700 dark:text-indigo-300 rounded-full flex items-center justify-center text-3xl font-bold mb-6 mx-auto group-hover:scale-110 transition-transform duration-300 border-4 border-white dark:border-slate-800 shadow-md">
              {member.name.charAt(0)}
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">{member.name}</h3>
            <p className="text-indigo-600 dark:text-indigo-400 font-medium text-sm mb-4">{member.role}</p>
            <p className="text-slate-500 dark:text-slate-400 text-sm">{member.bio}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
