import Link from "next/link";
import { Facebook, Instagram, Twitter, Mail } from "lucide-react";

const Footer = () => {
    return (
        <footer className="bg-foreground text-background py-16 mt-20">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
                <div className="col-span-1 md:col-span-2">
                    <h2 className="text-3xl font-serif font-bold text-accent-gold mb-4">JADID MEROSI</h2>
                    <p className="text-soft-gray/80 max-w-md leading-relaxed">
                        Bizning maqsadimiz — jadidlarimiz qoldirgan boy ma'naviy va ilmiy merosni kelajak avlodga yetkazish, ularning millat ravnaqi yo'lidagi xizmatlarini yoritib borishdir.
                    </p>
                </div>

                <div>
                    <h3 className="text-xl font-serif mb-6 text-accent-gold">Sahifalar</h3>
                    <ul className="space-y-4 text-soft-gray/80">
                        <li><Link href="/" className="hover:text-background transition-colors">Bosh sahifa</Link></li>
                        <li><Link href="/jadidlar" className="hover:text-background transition-colors">Jadidlar</Link></li>
                        <li><Link href="#" className="hover:text-background transition-colors">Maqolalar</Link></li>
                        <li><Link href="#" className="hover:text-background transition-colors">Meros</Link></li>
                    </ul>
                </div>

                <div>
                    <h3 className="text-xl font-serif mb-6 text-accent-gold">Bog'lanish</h3>
                    <div className="flex space-x-6 mb-8 text-soft-gray/80">
                        <Link href="#" className="hover:text-accent-gold transition-colors"><Twitter size={20} /></Link>
                        <Link href="#" className="hover:text-accent-gold transition-colors"><Instagram size={20} /></Link>
                        <Link href="#" className="hover:text-accent-gold transition-colors"><Facebook size={20} /></Link>
                    </div>
                    <div className="flex items-center space-x-3 text-soft-gray/80">
                        <Mail size={18} />
                        <span>info@jadidlar.uz</span>
                    </div>
                </div>
            </div>
            <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-soft-gray/10 text-center text-soft-gray/40 text-sm">
                <p>&copy; {new Date().getFullYear()} Jadid Merosi. Barcha huquqlar himoyalangan.</p>
            </div>
        </footer>
    );
};

export default Footer;
