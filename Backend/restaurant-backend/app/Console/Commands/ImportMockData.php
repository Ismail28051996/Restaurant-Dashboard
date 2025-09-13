<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;
use App\Models\Restaurant;
use App\Models\Order;
use Carbon\Carbon;

class ImportMockData extends Command {
    protected $signature = 'mock:import';
    protected $description = 'Import restaurants.json and orders.json from storage/app';

    public function handle(){
        DB::beginTransaction();
        try {
            $restaurantsPath = storage_path('app/restaurants.json');
            $ordersPath = storage_path('app/orders.json');

            if (!file_exists($restaurantsPath) || !file_exists($ordersPath)) {
                $this->error('Place restaurants.json and orders.json in storage/app/');
                return 1;
            }

            $restaurants = json_decode(file_get_contents($restaurantsPath), true);
            foreach ($restaurants as $r) {
                Restaurant::updateOrCreate(['id' => $r['id']], [
                    'name' => $r['name'] ?? null,
                    'city' => $r['city'] ?? null,
                    'cuisine' => $r['cuisine'] ?? null,
                    'meta' => $r,
                    'updated_at' => now(),
                ]);
            }

            $orders = json_decode(file_get_contents($ordersPath), true);
            foreach ($orders as $o) {
                $created = isset($o['created_at']) ? Carbon::parse($o['created_at']) : now();
                Order::updateOrCreate(['id' => $o['id']], [
                    'restaurant_id' => $o['restaurant_id'],
                    'order_amount' => $o['order_amount'] ?? 0,
                    'order_hour' => (int)$created->format('G'),
                    'metadata' => $o['items'] ?? $o['metadata'] ?? [],
                    'created_at' => $created,
                    'updated_at' => now(),
                    'status' => $o['status'] ?? null,
                ]);
            }

            DB::commit();
            $this->info("Imported restaurants and orders successfully.");
            return 0;
        } catch (\Throwable $e) {
            DB::rollBack();
            $this->error('Import failed: ' . $e->getMessage());
            return 1;
        }
    }
}
