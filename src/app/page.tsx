import Link from 'next/link';
import Image from 'next/image';

export default function Home() {
  return (
    <div className="relative min-h-screen">
      {/* Hero Section */}
      <main className="pt-48 pb-20 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-xs font-black uppercase tracking-widest animate-fade-in">
              <span className="flex h-2 w-2 rounded-full bg-indigo-600 mr-2 animate-pulse"></span>
              The Intelligent Campus Standard
            </div>
            <h1 className="text-6xl lg:text-8xl font-black tracking-tighter leading-[0.9] text-gray-900">
              Manage Your <br />
              <span className="text-gradient">Campus Pulse.</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-xl font-medium leading-relaxed">
              Experience the next generation of campus management. Efficient requirement tracking, instant QR reporting, and AI-powered resolution workflows.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Link href="/submit/manual" className="px-10 py-5 bg-white text-indigo-600 border-2 border-indigo-600 rounded-2xl text-lg font-black shadow-xl hover:bg-indigo-50 transition-all hover:-translate-y-1 active:scale-95">
                Report Issue
              </Link>
              <Link href="/register" className="px-10 py-5 bg-indigo-600 text-white rounded-2xl text-lg font-black shadow-xl shadow-indigo-200 hover:bg-indigo-700 transition-all hover:-translate-y-1 active:scale-95">
                Join System
              </Link>
            </div>
            <div className="pt-8 flex items-center gap-6">
              <div className="flex -space-x-4">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="w-12 h-12 rounded-full border-4 border-white bg-gray-200 overflow-hidden shadow-sm">
                    <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i * 123}`} alt="User" />
                  </div>
                ))}
              </div>
              <div className="text-sm font-bold text-gray-400">
                <span className="text-gray-900 font-black">2.5k+</span> Campus Personnel active
              </div>
            </div>
          </div>

          <div className="relative group">
            <div className="absolute -inset-4 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-3xl blur-2xl opacity-20 group-hover:opacity-30 transition-opacity"></div>
            <div className="relative glass border-white/50 rounded-[40px] p-4 shadow-2xl overflow-hidden animate-float">
              <Image
                src="/images/hero.png"
                alt="Dynamic Dashboard Visualization"
                width={1024}
                height={1024}
                priority
                className="rounded-[32px] w-full h-auto object-cover transform transition-transform group-hover:scale-[1.02] duration-700"
              />
            </div>
            {/* Floating Stats */}
            <div className="absolute top-10 -left-10 glass p-6 rounded-3xl shadow-2xl border-indigo-100 hidden sm:block animate-bounce-slow">
              <div className="text-[10px] font-black text-indigo-600 uppercase tracking-widest mb-1">Response Time</div>
              <div className="text-3xl font-black text-gray-900 tracking-tighter">12.4m</div>
              <div className="mt-2 h-1 w-full bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full w-2/3 bg-indigo-600 rounded-full"></div>
              </div>
            </div>
            <div className="absolute bottom-10 -right-5 glass p-6 rounded-3xl shadow-2xl border-purple-100 hidden sm:block animate-bounce-late">
              <div className="text-[10px] font-black text-purple-600 uppercase tracking-widest mb-1">Solved Today</div>
              <div className="text-3xl font-black text-gray-900 tracking-tighter">148+</div>
              <div className="flex gap-1 mt-2">
                {[1, 2, 3, 4, 5].map(i => <div key={i} className="h-3 w-1 bg-purple-500 rounded-full"></div>)}
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Features Grid */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl font-black text-gray-900 tracking-tighter">Empowering Campus Operations</h2>
          <p className="text-gray-500 font-medium max-w-lg mx-auto italic">High-performance tools for every role, from students to department heads.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { title: "QR Discovery", desc: "Instant issue reporting by scanning localized QR codes stationed across campus.", icon: "🎯" },
            { title: "AI Diagnostics", desc: "Smart categorization and priority routing powered by advanced neural models.", icon: "🧠" },
            { title: "Global Pulse", desc: "Real-time dashboard for super-admins to monitor every ticket on the territory.", icon: "⚡" }
          ].map((f, i) => (
            <div key={i} className="group p-8 rounded-[32px] bg-white border border-gray-100 shadow-md hover:shadow-2xl transition-all hover:-translate-y-2">
              <div className="text-4xl mb-6 bg-gray-50 h-16 w-16 flex items-center justify-center rounded-2xl group-hover:scale-110 group-hover:bg-indigo-50 transition-all">{f.icon}</div>
              <h3 className="text-xl font-black text-gray-900 tracking-tight mb-3">{f.title}</h3>
              <p className="text-gray-500 font-medium text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 text-gray-400 font-bold text-sm tracking-widest uppercase">
          <div>© 2026 SMARTCAMPUS INFRASTRUCTURE</div>
          <div className="flex gap-8">
            <a href="#" className="hover:text-indigo-600 transition-colors">Privacy</a>
            <a href="#" className="hover:text-indigo-600 transition-colors">Architecture</a>
            <a href="#" className="hover:text-indigo-600 transition-colors">Support</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
