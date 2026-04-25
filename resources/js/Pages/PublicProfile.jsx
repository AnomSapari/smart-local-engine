import { Head } from '@inertiajs/react';

export default function PublicProfile({ business }) {
    const waLink = `https://wa.me/${business.whatsapp_number}?text=Halo%20${business.name},%20saya%20tertarik%20dengan%20produk%20Anda.`;

    return (
        <div className="min-h-screen bg-white text-gray-900 font-sans selection:bg-indigo-100">
            <Head title={business.name} />
            
            {/* Minimalist Header / Brand */}
            <nav className="p-6 flex justify-center">
                <div className="text-sm font-black tracking-widest uppercase border-b-2 border-indigo-600 pb-1">
                    Verified Merchant
                </div>
            </nav>

            <main className="max-w-2xl mx-auto px-6 py-12 text-center">
                {/* Profile Decoration */}
                <div className="mb-8 inline-block p-2 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-600">
                    <div className="w-24 h-24 rounded-full bg-white flex items-center justify-center text-4xl shadow-inner">
                        🏪
                    </div>
                </div>

                <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-4 text-slate-900">
                    {business.name}
                </h1>
                
                <div className="w-16 h-1 bg-indigo-600 mx-auto mb-8 rounded-full"></div>

                <p className="text-lg md:text-xl text-gray-600 leading-relaxed mb-12 italic px-4">
                    "{business.description}"
                </p>

                {/* The Big Button */}
                <div className="space-y-4">
                    <a 
                        href={waLink}
                        target="_blank"
                        className="group relative inline-flex items-center justify-center w-full md:w-auto px-10 py-5 font-bold text-white transition-all duration-200 bg-green-500 rounded-2xl hover:bg-green-600 shadow-xl shadow-green-100 active:scale-95"
                    >
                        <span className="mr-3 text-xl">💬</span>
                        Hubungi via WhatsApp
                    </a>
                    
                    <p className="text-xs text-gray-400 uppercase tracking-widest pt-4">
                        Powered by SmartLocal Engine
                    </p>
                </div>
            </main>

            {/* Footer Decor */}
            <footer className="fixed bottom-0 left-0 right-0 p-8 flex justify-center opacity-20 pointer-events-none">
                <div className="text-8xl font-black text-slate-100 select-none uppercase">
                    {business.name}
                </div>
            </footer>
        </div>
    );
}