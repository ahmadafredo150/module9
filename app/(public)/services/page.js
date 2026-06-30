import servicesData from '@/data/services.json';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

export const metadata = {
  title: 'Layanan | TechNova',
};

export default function Services() {
  return (
    <div className="pt-8 max-w-5xl mx-auto">
      <div className="text-center mb-16 relative">
        <div className="absolute top-0 right-1/4 w-64 h-64 bg-violet-500/10 rounded-full blur-3xl -z-10"></div>
        <h1 className="text-4xl md:text-6xl font-extrabold mb-6 text-slate-900 dark:text-white tracking-tight">
          Layanan Unggulan Kami
        </h1>
        <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
          Dari tahap konsep desain hingga peluncuran ke publik, kami menyediakan layanan end-to-end untuk memastikan produk digital Anda memenangkan persaingan di pasar.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {servicesData.map((service, index) => (
          <div key={service.id} className="bg-white dark:bg-slate-900 p-8 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 hover:shadow-xl hover:border-indigo-100 dark:hover:border-indigo-900/50 transition-all duration-300 hover:-translate-y-2 group relative overflow-hidden flex flex-col">
            <div className="absolute -right-6 -top-6 w-24 h-24 bg-gradient-to-br from-indigo-50 to-violet-50 dark:from-indigo-900/20 dark:to-violet-900/20 rounded-full group-hover:scale-150 transition-transform duration-500 -z-10"></div>
            
            <div className="w-14 h-14 bg-indigo-50 dark:bg-slate-800/80 text-indigo-600 dark:text-indigo-400 rounded-2xl flex items-center justify-center font-bold text-xl mb-6 shadow-sm border border-indigo-100 dark:border-slate-700 group-hover:bg-indigo-600 dark:group-hover:bg-indigo-500 group-hover:text-white transition-colors duration-300">
              0{index + 1}
            </div>
            <h2 className="text-2xl font-bold mb-4 text-slate-900 dark:text-white flex-grow">{service.title}</h2>
            <p className="text-slate-500 dark:text-slate-400 leading-relaxed mb-8">{service.description}</p>
            
            <Link href="/contact" className="inline-flex items-center text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 transition-colors group/link mt-auto">
              Konsultasi Proyek Ini
              <ArrowRight size={16} className="ml-1.5 group-hover/link:translate-x-1 transition-transform" />
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
