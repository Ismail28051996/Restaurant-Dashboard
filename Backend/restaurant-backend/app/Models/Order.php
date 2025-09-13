<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Order extends Model {
    protected $guarded = [];
    protected $casts = [
        'metadata' => 'array',
        'order_amount' => 'float',
        'created_at' => 'datetime',
    ];

    public function restaurant(): BelongsTo {
        return $this->belongsTo(Restaurant::class);
    }
}
