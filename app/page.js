import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  BookOpen,
  Newspaper,
  Theater,
  History,
  ArrowRight,
  Lightbulb,
  ShieldCheck,
  Globe,
  Users
} from "lucide-react";
import Link from "next/link";
import { jadidlar } from "@/data/jadidlar";
import JadidCard from "@/components/JadidCard";

export default function Home() {
  const stats = [
    { icon: <Users className="text-accent-gold" />, label: "Jadidlar soni", value: "100+" },
    { icon: <BookOpen className="text-accent-gold" />, label: "Ma'rifat maskanlari", value: "300+" },
    { icon: <Newspaper className="text-accent-gold" />, label: "Matbuot nashrlari", value: "50+" },
    { icon: <Theater className="text-accent-gold" />, label: "Teatr truppalari", value: "20+" },
  ];

  const values = [
    {
      icon: <Lightbulb size={32} className="text-primary-green" />,
      title: "Ilm",
      desc: "Zamonaning ilg'or fanlarini o'rganish va millatni savodli qilish."
    },
    {
      icon: <Globe size={32} className="text-primary-green" />,
      title: "Ma'rifat",
      desc: "Insonlar ongini uyg'otish va milliy madaniyatni yuksaltirish."
    },
    {
      icon: <ShieldCheck size={32} className="text-primary-green" />,
      title: "Ozodlik",
      desc: "Siyosiy va iqtisodiy mustaqillikka erishish yo'lidagi kurash."
    },
    {
      icon: <History size={32} className="text-primary-green" />,
      title: "Milliy ong",
      desc: "Milliy o'zlikni anglash va millat g'ururini tiklash."
    },
  ];

  return (
    <main className="min-h-screen bg-background selection:bg-accent-gold/30">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden min-h-[90vh] flex items-center">
        <div className="absolute inset-0 national-pattern" />
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10">
          <div className="animate-in fade-in slide-in-from-left duration-1000">
            <span className="text-accent-gold font-bold tracking-widest text-sm uppercase mb-4 block">
              Yangilanish davri merosi
            </span>
            <h1 className="text-5xl md:text-7xl font-serif font-black leading-tight mb-8 text-foreground">
              Jadidlar — <br />
              <span className="text-primary-green">millat uyg'onishining</span> asoschilari
            </h1>
            <p className="text-xl text-foreground/70 mb-10 leading-relaxed max-w-xl">
              XX asr boshida o'zbek xalqining ilm, ma'rifat va ozodlik yo'lidagi
              kurashini boshlab bergan buyuk siymolar hayoti va faoliyati.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <Link
                href="/jadidlar"
                className="bg-primary-green text-background px-8 py-4 rounded-xl font-bold flex items-center justify-center space-x-2 hover:bg-primary-green/90 transition-all shadow-lg hover:shadow-primary-green/20"
              >
                <span>Jadidlar bilan tanishish</span>
                <ArrowRight size={20} />
              </Link>
              <Link
                href="#"
                className="border border-soft-gray bg-white/50 backdrop-blur-sm px-8 py-4 rounded-xl font-bold flex items-center justify-center hover:bg-white transition-all"
              >
                Maqolalarni o'qish
              </Link>
            </div>
          </div>
          <div className="relative hidden md:block animate-in fade-in zoom-in duration-1000 delay-200">
            <div className="absolute inset-0 bg-accent-gold/10 rounded-3xl -rotate-3 scale-95" />
            <div className="relative bg-soft-gray aspect-[4/5] rounded-3xl border border-soft-gray/50 shadow-2xl overflow-hidden grayscale hover:grayscale-0 transition-all duration-1000">
              <div className="absolute inset-0 flex items-center justify-center text-primary-green/5">
                <History size={200} />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-12 bg-gradient-to-t from-black/60 to-transparent text-white">
                <p className="text-sm font-bold tracking-widest uppercase mb-2">Tarixiy kadr</p>
                <h3 className="text-2xl font-serif">O'sha davr matbuoti sahifalaridan</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Block */}
      <section className="py-20 bg-foreground">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((item, idx) => (
              <div
                key={idx}
                className="p-8 bg-white/5 rounded-2xl border border-white/10 hover:border-accent-gold/30 transition-all group"
              >
                <div className="mb-4 transform group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <div className="text-3xl font-bold text-background mb-1">{item.value}</div>
                <div className="text-sm text-soft-gray/60 uppercase tracking-wider font-bold">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Qadriyatlar bo'limi */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-serif font-black mb-6">Asosiy Qadriyatlarimiz</h2>
            <p className="text-foreground/60 max-w-2xl mx-auto text-lg leading-relaxed">
              Jadidlar harakatining zamirida yotgan va bugungi kun uchun ham dolzarb bo'lgan oliy g'oyalar.
            </p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {values.map((v, i) => (
              <div key={i} className="bg-white p-10 rounded-3xl border border-soft-gray hover:shadow-xl transition-all duration-500">
                <div className="mb-8 p-4 bg-primary-green/5 w-fit rounded-2xl">
                  {v.icon}
                </div>
                <h3 className="text-2xl font-serif font-bold mb-4">{v.title}</h3>
                <p className="text-foreground/70 leading-relaxed">
                  {v.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Selected Jadids Section */}
      <section className="py-32 bg-soft-gray/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <h2 className="text-4xl md:text-5xl font-serif font-black mb-6">Buyuk Siymolar</h2>
              <p className="text-foreground/60 max-w-xl text-lg leading-relaxed">
                Tariximizning o'chmas sahifalarini bitgan, millat ozodligi yo'lida jon fido qilgan siymolar bilan yaqindan tanishing.
              </p>
            </div>
            <Link
              href="/jadidlar"
              className="group flex items-center space-x-3 font-bold text-primary-green hover:text-accent-gold transition-colors"
            >
              <span>Barcha jadidlarni ko'rish</span>
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {jadidlar.slice(0, 3).map((jadid) => (
              <JadidCard key={jadid.id} jadid={jadid} />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
