<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AnalyticsController;
/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "api" middleware group. Make something great!
|
*/

Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});

//for Testing 
// Route::get('/ping', function () {
//     return response()->json(['status' => 'ok']);
// });

Route::get('/restaurants', [AnalyticsController::class, 'restaurants']);
Route::get('/restaurants/{id}', [AnalyticsController::class, 'restaurant']);
Route::get('/restaurants/{id}/trends', [AnalyticsController::class, 'trends']);
Route::get('/abc/top', [AnalyticsController::class, 'topRestaurants']);
Route::get('/orders/filter', [AnalyticsController::class, 'filterOrders']);

