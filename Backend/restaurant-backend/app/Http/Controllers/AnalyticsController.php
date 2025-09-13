<?php

namespace App\Http\Controllers;

use App\Models\Restaurant;
use App\Models\Order;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Cache;
use Carbon\Carbon;

class AnalyticsController extends Controller {

    public function restaurants(Request $req) {
        $q = $req->query('q');
        $sortBy = $req->query('sortBy','name');
        $order = $req->query('order','asc');
        $perPage = (int)$req->query('per_page', 20);

        $query = Restaurant::query()
            ->when($q, fn($qry) => $qry->where('name','like',"%{$q}%")->orWhere('city','like',"%{$q}%"))
            ->orderBy($sortBy, $order);

        return $query->paginate($perPage);
    }

    public function restaurant($id) {
        $r = Restaurant::withCount('orders')->findOrFail($id);
        return response()->json($r);
    }

    // trends: daily orders, revenue, aov, peak hour per day
    public function trends(Request $req, $id) {
        $from = $req->query('start_date');
        $to = $req->query('end_date');

        $fromDate = $from ? Carbon::parse($from)->startOfDay()->toDateString() : null;
        $toDate = $to ? Carbon::parse($to)->endOfDay()->toDateString() : null;

        $cacheKey = "trends:{$id}:{$fromDate}:{$toDate}";
        $cached = Cache::get($cacheKey);
        if ($cached) return response()->json($cached);

        $base = Order::query()
            ->where('restaurant_id', $id)
            ->when($fromDate, fn($q)=> $q->whereDate('created_at','>=',$fromDate))
            ->when($toDate, fn($q)=> $q->whereDate('created_at','<=',$toDate));

        // daily orders & revenue
        $daily = (clone $base)
            ->select(DB::raw('DATE(created_at) as date'), DB::raw('COUNT(*) as orders_count'), DB::raw('SUM(order_amount) as total_revenue'))
            ->groupBy('date')
            ->orderBy('date')
            ->get();

        $aov = $daily->map(fn($d) => [
            'date' => $d->date,
            'avg_order_value' => $d->orders_count ? round($d->total_revenue / $d->orders_count, 2) : 0
        ]);

        // peak hour per day
        $hourly = (clone $base)
            ->select(DB::raw('DATE(created_at) as date'), DB::raw('HOUR(created_at) as hour'), DB::raw('COUNT(*) as orders'))
            ->groupBy('date','hour')
            ->orderBy('date')
            ->orderByDesc('orders')
            ->get();

        $peak = $hourly->groupBy('date')->map(function($rows, $date) {
            $top = $rows->sortByDesc('orders')->first();
            return [
                'date' => $date,
                'peak_hour' => (int)$top->hour,
                'orders' => (int)$top->orders
            ];
        })->values();

        $result = [
            'daily' => $daily,
            'aov' => $aov,
            'peak_hour_per_day' => $peak,
        ];

        Cache::put($cacheKey, $result, now()->addMinutes(10));

        return response()->json($result);
    }

    public function topRestaurants(Request $req)
    {
        $limit = (int) $req->query('limit', 3);

        $query = DB::table('orders')
        ->join('restaurants', 'orders.restaurant_id', '=', 'restaurants.id')
        ->select(
            'orders.restaurant_id',
            'restaurants.name',
            'restaurants.city',
            DB::raw('SUM(orders.order_amount) as revenue')
        )
        ->groupBy('orders.restaurant_id', 'restaurants.name', 'restaurants.city')
        ->orderByDesc('revenue')
        ->limit($limit)
        ->get();

    $result = $query->map(function ($r) {
        return [
            'restaurant_id' => $r->restaurant_id,
            'name' => $r->name,
            'city' => $r->city,
            'revenue' => (float) $r->revenue
        ];
    });

    return response()->json($result);
}


    // general order filter (for listing or debugging)
    public function filterOrders(Request $req) {
        $q = Order::query();
        if ($req->filled('restaurant_id')) $q->where('restaurant_id', $req->restaurant_id);
        if ($req->filled('start_date')) $q->whereDate('created_at', '>=', Carbon::parse($req->start_date));
        if ($req->filled('end_date')) $q->whereDate('created_at', '<=', Carbon::parse($req->end_date));
        if ($req->filled('min_amount')) $q->where('order_amount','>=',$req->min_amount);
        if ($req->filled('max_amount')) $q->where('order_amount','<=',$req->max_amount);
        if ($req->filled('start_hour') && $req->filled('end_hour')) $q->whereRaw('HOUR(created_at) BETWEEN ? AND ?', [$req->start_hour, $req->end_hour]);

        return $q->paginate(20);
    }
}

