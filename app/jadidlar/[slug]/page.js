import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { jadidlar } from "@/data/jadidlar";
import { ArrowLeft, Quote, Book, Calendar, MapPin, Feather } from "lucide-react";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
    return jadidlar.map((jadid) => ({
        slug: jadid.slug,
    }));
}

export default async function JadidDetailPage({ params }) {
    const { slug } = await params;
    const jadid = jadidlar.find((j) => j.slug === slug);

    if (!jadid) {
        notFound();
    }

    return (
        <main className="min-h-screen bg-background">
            <Navbar />

            <div className="pt-32 pb-12">
                <div className="max-w-7xl mx-auto px-6">
                    <Link
                        href="/jadidlar"
                        className="inline-flex items-center space-x-2 text-primary-green hover:text-accent-gold transition-colors font-bold mb-12 group"
                    >
                        <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
                        <span>Ro'yxatga qaytish</span>
                    </Link>

                    <div className="grid lg:grid-cols-12 gap-16">
                        {/* Image & Basic Info */}
                        <div className="lg:col-span-4">
                            <div className="sticky top-32">
                                <div className="bg-soft-gray aspect-[3/4] rounded-3xl overflow-hidden border border-soft-gray mb-8 grayscale hover:grayscale-0 transition-all duration-1000">
                                    {/* Placeholder for real image */}
                                    <div className="w-full h-full flex items-center justify-center text-primary-green/10">
                                        <Feather size={120} />
                                    </div>
                                </div>

                                <div className="space-y-6">
                                    <div className="flex items-center space-x-4 p-4 bg-white rounded-2xl border border-soft-gray">
                                        <div className="p-3 bg-primary-green/5 rounded-xl text-primary-green">
                                            <Calendar size={24} />
                                        </div>
                                        <div>
                                            <p className="text-xs font-bold uppercase tracking-widest text-foreground/40">Yillar</p>
                                            <p className="font-serif font-bold text-lg">{jadid.birthYear} — {jadid.deathYear}</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center space-x-4 p-4 bg-white rounded-2xl border border-soft-gray">
                                        <div className="p-3 bg-primary-green/5 rounded-xl text-primary-green">
                                            <MapPin size={24} />
                                        </div>
                                        <div>
                                            <p className="text-xs font-bold uppercase tracking-widest text-foreground/40">Faoliyat joyi</p>
                                            <p className="font-serif font-bold text-lg">Turkiston</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Biography & Details */}
                        <div className="lg:col-span-8">
                            <span className="text-accent-gold font-bold tracking-widest text-sm uppercase mb-4 block">
                                {jadid.tags.join(" • ")}
                            </span>
                            <h1 className="text-5xl md:text-7xl font-serif font-black mb-10 leading-tight">
                                {jadid.name}
                            </h1>

                            <div className="prose prose-lg max-w-none text-foreground/80 leading-relaxed mb-16">
                                <p className="text-2xl font-serif text-foreground mb-8 leading-snug">
                                    {jadid.shortDescription}
                                </p>
                                <div className="space-y-6">
                                    {jadid.fullDescription.split('\n').map((p, i) => (
                                        <p key={i}>{p}</p>
                                    ))}
                                </div>
                            </div>

                            {/* Quotes Section */}
                            {jadid.quotes && jadid.quotes.length > 0 && (
                                <div className="bg-foreground text-background p-12 rounded-[3rem] mb-20 relative overflow-hidden group">
                                    <div className="absolute top-0 right-10 text-white/5 group-hover:text-accent-gold/5 transition-colors duration-1000">
                                        <Quote size={200} />
                                    </div>
                                    <h3 className="text-accent-gold font-bold tracking-widest text-xs uppercase mb-10 relative z-10">
                                        Siyratidan durdona so'zlar
                                    </h3>
                                    <div className="space-y-12 relative z-10">
                                        {jadid.quotes.map((quote, idx) => (
                                            <blockquote key={idx} className="border-l-4 border-accent-gold pl-8">
                                                <p className="text-2xl md:text-3xl font-serif italic mb-4 leading-relaxed">
                                                    "{quote}"
                                                </p>
                                            </blockquote>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Works Section placeholder */}
                            <div>
                                <h3 className="text-3xl font-serif font-bold mb-8 flex items-center space-x-4">
                                    <Book size={32} className="text-primary-green" />
                                    <span>Mashhur asarlari</span>
                                </h3>
                                <div className="grid gap-4">
                                    <div className="bg-white p-6 rounded-2xl border border-soft-gray hover:border-accent-gold transition-colors">
                                        <p className="font-bold text-lg mb-1">Tarixiy qo'lyozmalar to'plami</p>
                                        <p className="text-foreground/50 text-sm">Ushbu asar jadidning asosiy ilmiy ishlarini o'z ichiga oladi.</p>
                                    </div>
                                    <div className="bg-white p-6 rounded-2xl border border-soft-gray hover:border-accent-gold transition-colors">
                                        <p className="font-bold text-lg mb-1">Ma'rifat darsliklari</p>
                                        <p className="text-foreground/50 text-sm">Yangi usul maktablari uchun tayyorlangan o'quv qo'llanmalari.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </main>
    );
}
