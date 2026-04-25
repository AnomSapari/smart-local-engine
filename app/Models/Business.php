<?php

namespace App\Models;

use App\Models\User;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Business extends Model
{
    // Tambahkan baris ini (PENTING!)
    protected $fillable = [
        'user_id',
        'name',
        'description',
        'whatsapp_number',
        'slug',
    ];

    // Hubungkan balik ke User (Kebalikan dari hasMany)
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
