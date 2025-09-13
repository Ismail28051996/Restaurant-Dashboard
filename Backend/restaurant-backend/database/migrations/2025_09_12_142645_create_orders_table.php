<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
       Schema::create('orders', function(Blueprint $table){
            $table->id();
            $table->foreignId('restaurant_id')->constrained('restaurants')->onDelete('cascade');
            $table->decimal('order_amount', 12, 2)->index();
            $table->unsignedTinyInteger('order_hour')->nullable()->index();
            $table->string('status')->nullable()->index();
            $table->json('metadata')->nullable();
            $table->timestamps(); // created_at used for date/time
            $table->index(['restaurant_id','created_at']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('orders');
    }
};
