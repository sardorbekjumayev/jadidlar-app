"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JadidCard from "@/components/JadidCard";
import { jadidlar } from "@/data/jadidlar";
import { Search, SlidersHorizontal } from "lucide-react";

export default function JadidlarPage() {
    const [searchQuery, setSearchQuery] = useState("");

    const filteredJadidlar = jadidlar.filter((jadid) =>
        jadid.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        jadid.shortDescription.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <main className="min-h-screen bg-background">
            <Navbar />

            <header className="pt-40 pb-20 bg-soft-gray/30">
                <div className="max-w-7xl mx-auto px-6">
                    <h1 className="text-4xl md:text-6xl font-serif font-black mb-6">Jadidlar va ularning hayoti</h1>
                    <p className="text-foreground/60 max-w-2xl text-lg leading-relaxed mb-12">
                        Millatimiz tarixidagi eng yorqin siymolar, ularning hayot yo'li va qoldirgan o'chmas merosi haqida batafsil ma'lumot oling.
                    </p>

                    {/* Search Bar */}
                    <div className="relative max-w-3xl">
                        <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none text-foreground/40">
                            <Search size={20} />
                        </div>
                        <input
                            type="text"
                            placeholder="Jadid nomini yozing (masalan: Behbudiy)..."
                            className="w-full bg-white border border-soft-gray rounded-2xl py-5 pl-14 pr-6 text-lg focus:outline-none focus:ring-2 focus:ring-primary-green/20 focus:border-primary-green transition-all shadow-sm"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                        <button className="absolute inset-y-3 right-3 bg-primary-green text-background px-6 rounded-xl font-bold flex items-center space-x-2 hover:bg-primary-green/90 transition-all">
                            <SlidersHorizontal size={18} />
                            <span className="hidden sm:inline">Filtrlar</span>
                        </button>
                    </div>
                </div>
            </header>

            <section className="py-20">
                <div className="max-w-7xl mx-auto px-6">
                    {filteredJadidlar.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
                            {filteredJadidlar.map((jadid) => (
                                <JadidCard key={jadid.id} jadid={jadid} />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-32 bg-soft-gray/20 rounded-3xl border border-dashed border-soft-gray">
                            <div className="mb-6 inline-flex p-6 bg-white rounded-full text-soft-gray">
                                <Search size={48} />
                            </div>
                            <h3 className="text-2xl font-serif font-bold mb-2">Hech narsa topilmadi</h3>
                            <p className="text-foreground/50">
                                Qidiruv so'roviga mos keladigan jadid topilmadi. Boshqa so'z bilan urinib ko'ring.
                            </p>
                        </div>
                    )}
                </div>
            </section>

            <Footer />
        </main>
    );
}
