import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';
import { useState } from 'react';
import axios from 'axios';

export default function Dashboard({ businesses }) {
    const [aiResult, setAiResult] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [showModal, setShowModal] = useState(false);

    const handleGenerateAI = async (id) => {
        setIsLoading(true);
        setShowModal(true);
        setAiResult('');
        try {
            const response = await axios.post(route('business.generate-ai'), { id });
            setAiResult(response.data.result);
        } catch (error) {
            setAiResult('Waduh, koneksi ke otak AI terputus. Cek API Key Anda!');
        } finally {
            setIsLoading(false);
        }
    };

    // Fungsi salin teks otomatis
    const copyToClipboard = () => {
        navigator.clipboard.writeText(aiResult);
        alert('Konten berhasil disalin! Siap posting di Sosmed 🚀');
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-2xl font-black bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent italic">
                    SmartLocal Engine v1.0
                </h2>
            }
        >
            <Head title="Dashboard Energetik" />

            {/* Background Decorator */}
            <div className="relative min-h-screen bg-slate-50 overflow-hidden">
                <div className="absolute top-0 left-0 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
                <div className="absolute top-0 right-0 w-96 h-96 bg-yellow-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
                <div className="absolute -bottom-8 left-20 w-96 h-96 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>

                <div className="relative py-12 px-4">
                    <div className="mx-auto max-w-7xl">
                        
                        {/* Header Section */}
                        <div className="mb-10 flex flex-col md:flex-row justify-between items-center bg-white/70 backdrop-blur-md p-8 rounded-3xl border border-white shadow-xl">
                            <div>
                                <h1 className="text-3xl font-extrabold text-gray-900">Halo, Entrepreneur! 👋</h1>
                                <p className="text-gray-500 mt-1">Hari ini adalah hari yang tepat untuk mengembangkan bisnis Anda.</p>
                            </div>
                            <Link 
                                href={route('business.create')} 
                                className="mt-4 md:mt-0 group relative inline-flex items-center justify-center px-8 py-3 font-bold text-white transition-all duration-200 bg-indigo-600 font-pj rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900 hover:bg-indigo-700 shadow-lg shadow-indigo-200"
                            >
                                + Daftarkan Bisnis Baru
                            </Link>
                        </div>

                        {/* Grid List Bisnis */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                            {businesses.map((item) => (
                                <div key={item.id} className="group relative bg-white/80 backdrop-blur-sm p-1 rounded-3xl transition-all duration-300 hover:-translate-y-2">
                                    {/* Efek Gradient Border saat Hover */}
                                    <div className="absolute -inset-0.5 bg-gradient-to-r from-pink-600 to-purple-600 rounded-3xl opacity-0 group-hover:opacity-100 transition duration-300 blur"></div>
                                    
                                    <div className="relative bg-white p-8 rounded-[1.4rem] h-full flex flex-col justify-between">
                                        <div>
                                            <div className="flex justify-between items-start mb-4">
                                                <div className="p-3 bg-indigo-50 rounded-2xl text-indigo-600">
                                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
</svg>
                                                </div>
                                                <span className="text-[10px] font-bold px-3 py-1 bg-green-100 text-green-700 rounded-full uppercase tracking-widest">Active</span>
                                            </div>
                                            <h4 className="text-2xl font-black text-gray-800 group-hover:text-indigo-600 transition tracking-tight">{item.name}</h4>

                                               {/* Tambahkan ini di bawah nama bisnis item.name */}
<a 
    href={`/p/${item.slug}`} 
    target="_blank" 
    className="text-[10px] text-indigo-500 hover:underline font-mono"
>
    {window.location.origin}/p/{item.slug} 🔗
</a>

                                            <p className="text-gray-500 text-sm mt-3 leading-relaxed line-clamp-3 italic">
                                                "{item.description}"
                                            </p>
                                        </div>

                                        <div className="mt-8">
                                            <div className="flex items-center text-xs font-bold text-gray-400 mb-6 tracking-widest">
                                                <span className="mr-2">WHATSAPP:</span>
                                                <span className="text-gray-900">{item.whatsapp_number}</span>
                                            </div>
                                            <button 
                                                onClick={() => handleGenerateAI(item.id)}
                                                className="w-full bg-slate-900 text-white py-4 rounded-2xl font-black hover:bg-purple-700 transition-all duration-300 flex items-center justify-center gap-2 group-hover:shadow-2xl group-hover:shadow-purple-200"
                                            >
                                                <span>✨ GENERATE AI CONTENT</span>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* AI MODAL - ULTRA MODERN */}
            {showModal && (
                <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xl flex items-center justify-center p-4 z-50">
                    <div className="bg-white w-full max-w-2xl rounded-[2.5rem] shadow-2xl overflow-hidden animate-modal-in">
                        <div className="p-8 border-b border-gray-100 flex justify-between items-center bg-gradient-to-r from-purple-50 to-indigo-50">
                            <div>
                                <h3 className="font-black text-2xl text-slate-800">Hasil Racikan AI ✨</h3>
                                <p className="text-sm text-purple-600 font-medium">Konten promosi siap pakai untuk Anda</p>
                            </div>
                            <button onClick={() => setShowModal(false)} className="bg-white p-2 rounded-full shadow-sm hover:bg-red-50 hover:text-red-500 transition text-2xl">×</button>
                        </div>
                        <div className="p-10">
                            {isLoading ? (
                                <div className="flex flex-col items-center py-10 text-center">
                                    <div className="relative">
                                        <div className="h-20 w-20 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin"></div>
                                        <div className="absolute inset-0 flex items-center justify-center font-bold text-purple-600 animate-pulse">AI</div>
                                    </div>
                                    <p className="mt-6 text-gray-500 font-medium">Menganalisis bisnis Anda...</p>
                                </div>
                            ) : (
                                <div className="relative group">
                                    <div className="whitespace-pre-wrap text-gray-700 leading-relaxed bg-slate-50 p-8 rounded-3xl border-2 border-dashed border-purple-200 font-medium italic">
                                        {aiResult}
                                    </div>
                                </div>
                            )}
                        </div>
                        <div className="p-8 bg-slate-50 flex gap-3">
                            <button onClick={() => setShowModal(false)} className="flex-1 px-6 py-4 rounded-2xl font-bold text-gray-500 hover:bg-gray-100 transition">Tutup</button>
                            <button 
                                onClick={copyToClipboard}
                                className="flex-[2] bg-indigo-600 text-white px-6 py-4 rounded-2xl font-bold hover:bg-indigo-700 transition shadow-xl shadow-indigo-200"
                            >
                                Salin Konten Sekarang 📋
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </AuthenticatedLayout>
    );
}