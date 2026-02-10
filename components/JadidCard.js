import Link from "next/link";
import { ArrowRight, Calendar, User } from "lucide-react";

const JadidCard = ({ jadid }) => {
    return (
        <div className="group bg-background border border-soft-gray rounded-xl overflow-hidden hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
            <div className="relative h-64 overflow-hidden bg-soft-gray">
                {/* Placeholder image logic - in a real app, use next/image */}
                <div className="w-full h-full flex items-center justify-center text-primary-green/20 grayscale group-hover:grayscale-0 transition-all duration-700">
                    <User size={80} />
                </div>
                <div className="absolute top-4 left-4 bg-accent-gold text-foreground text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest">
                    {jadid.tags[0]}
                </div>
            </div>

            <div className="p-8">
                <div className="flex items-center space-x-2 text-primary-green/60 text-sm mb-3">
                    <Calendar size={14} />
                    <span>{jadid.birthYear} — {jadid.deathYear}</span>
                </div>

                <h3 className="text-2xl font-serif font-bold mb-4 group-hover:text-primary-green transition-colors">
                    {jadid.name}
                </h3>

                <p className="text-foreground/70 line-clamp-2 mb-6 leading-relaxed">
                    {jadid.shortDescription}
                </p>

                <Link
                    href={`/jadidlar/${jadid.slug}`}
                    className="inline-flex items-center space-x-2 text-sm font-bold text-primary-green group-hover:text-accent-gold transition-colors"
                >
                    <span>Batafsil tanishish</span>
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </Link>
            </div>
        </div>
    );
};

export default JadidCard;
