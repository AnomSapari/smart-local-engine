<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use App\Models\Business;
use Illuminate\Support\Str;
use Illuminate\Http\Request;
use Illuminate\Routing\Controller;
use Illuminate\Support\Facades\Http; // Tambahkan ini supaya class Controller dikenali

class BusinessController extends Controller
{
    public function create()
    {
        return Inertia::render('Business/Create');
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'required',
            'whatsapp_number' => 'required',
        ]);

        $request->user()->businesses()->create([
            'name' => $request->name,
            'slug' => Str::slug($request->name) . '-' . Str::random(5), // Membuat link unik: nama-bisnis-xxxxx
            'description' => $request->description,
            'whatsapp_number' => $request->whatsapp_number,
        ]);

        return redirect()->route('dashboard');
    }

    public function generateAI(Request $request)
    {
        $business = Business::findOrFail($request->id);
        $apiKey = env('GEMINI_API_KEY');

        // Prompt: Instruksi untuk AI (Prompt Engineering)
        $prompt = "Buatkan 3 caption Instagram yang sangat menarik, energetik, dan menjual untuk bisnis saya. 
               Nama Bisnis: {$business->name}. 
               Deskripsi: {$business->description}. 
               Gunakan bahasa yang santai, tambahkan banyak emoji, dan berikan hashtag yang relevan.";

        // Kirim permintaan ke Google Gemini
        $response = Http::withHeaders([
            'Content-Type' => 'application/json',
        ])->post("https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key={$apiKey}", [
            'contents' => [
                [
                    'parts' => [
                        ['text' => $prompt]
                    ]
                ]
            ]
        ]);

        $data = $response->json();

        // Ambil teks hasil generate AI
        $aiResult = $data['candidates'][0]['content']['parts'][0]['text'] ?? 'Maaf, AI sedang lelah. Coba lagi nanti.';

        return response()->json(['result' => $aiResult]);
    }

    public function showPublic($slug)
    {
        $business = Business::where('slug', $slug)->firstOrFail();

        return Inertia::render('PublicProfile', [
            'business' => $business
        ]);
    }
}
