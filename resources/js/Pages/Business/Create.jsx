import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm } from '@inertiajs/react';

export default function Create() {
    // Ini adalah 'Magic' dari Inertia untuk handle form
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        description: '',
        whatsapp_number: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('business.store'));
    };

    return (
        <AuthenticatedLayout header={<h2 className="text-xl font-semibold">Daftarkan UMKM Anda</h2>}>
            <Head title="Daftar Bisnis" />
            <div className="py-12">
                <div className="max-w-2xl mx-auto sm:px-6 lg:px-8">
                    <form onSubmit={submit} className="bg-white p-8 shadow-sm rounded-xl border">
                        <div className="mb-4">
                            <label className="block text-gray-700 font-bold mb-2">Nama Bisnis</label>
                            <input 
                                type="text" 
                                className="w-full border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500"
                                value={data.name}
                                onChange={e => setData('name', e.target.value)}
                            />
                            {errors.name && <div className="text-red-500 text-sm mt-1">{errors.name}</div>}
                        </div>

                        <div className="mb-4">
                            <label className="block text-gray-700 font-bold mb-2">Deskripsi</label>
                            <textarea 
                                className="w-full border-gray-300 rounded-lg shadow-sm"
                                value={data.description}
                                onChange={e => setData('description', e.target.value)}
                            ></textarea>
                        </div>

                        <div className="mb-4">
                            <label className="block text-gray-700 font-bold mb-2">No WhatsApp (62xxx)</label>
                            <input 
                                type="text" 
                                className="w-full border-gray-300 rounded-lg shadow-sm"
                                value={data.whatsapp_number}
                                onChange={e => setData('whatsapp_number', e.target.value)}
                            />
                        </div>

                        <button 
                            disabled={processing}
                            className="w-full bg-indigo-600 text-white py-3 rounded-lg font-bold hover:bg-indigo-700 transition"
                        >
                            {processing ? 'Menyimpan...' : 'Simpan Bisnis'}
                        </button>
                    </form>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}