<?php

namespace App\Http\Controllers;

use App\Models\Order;
use Illuminate\Http\Request;
use Tymon\JWTAuth\Facades\JWTAuth;
use Illuminate\Support\Facades\Log;

class OrderController extends Controller
{
    public function index(Request $request)
    {
        try {
            $token = $request->bearerToken() ?? $request->query('token') ?? $request->input('token');
            $payload = JWTAuth::setToken($token)->getPayload();
            $userId = $payload['sub'];

            $orders = Order::where('customer_id', $userId)
                ->orderBy('created_at', 'desc')
                ->get();

            return response()->json($orders);

        } catch (\Exception $e) {
            Log::error('Error fetching orders: ' . $e->getMessage());
            return response()->json([
                'status' => 'error',
                'message' => 'Failed to fetch orders'
            ], 500);
        }
    }

    public function store(Request $request)
    {
        try {
            $token = $request->bearerToken() ?? $request->query('token') ?? $request->input('token');
            $payload = JWTAuth::setToken($token)->getPayload();
            $userId = $payload['sub'];

            $validated = $request->validate([
                'name' => 'required|string|max:255',
                'address' => 'required|string|max:255',
                'phone' => 'required|string|max:20',
                'state' => 'required|string|max:255',
                'notes' => 'nullable|string',
                'items' => 'required|array',
                'total' => 'required|numeric'
            ]);

            $order = Order::create([
                'customer_id' => $userId,
                'name' => $validated['name'],
                'address' => $validated['address'],
                'phone' => $validated['phone'],
                'state' => $validated['state'],
                'notes' => $validated['notes'] ?? null,
                'items' => $validated['items'],
                'total' => $validated['total'],
                'status' => 'Waiting confirmation'
            ]);

            return response()->json($order, 201);

        } catch (\Exception $e) {
            Log::error('Error creating order: ' . $e->getMessage());
            return response()->json([
                'status' => 'error',
                'message' => 'Failed to create order'
            ], 500);
        }
    }

    public function update(Request $request, Order $order)
    {
        try {
            $validated = $request->validate([
                'status' => 'required|in:Waiting confirmation,Confirmed,On route,Delivered,Canceled'
            ]);

            $order->update($validated);

            return response()->json($order);

        } catch (\Exception $e) {
            Log::error('Error updating order: ' . $e->getMessage());
            return response()->json([
                'status' => 'error',
                'message' => 'Failed to update order'
            ], 500);
        }
    }

    public function show($id)
    {
        try {
            $token = request()->bearerToken() ?? request()->query('token') ?? request()->input('token');
            $payload = JWTAuth::setToken($token)->getPayload();
            $userId = $payload['sub'];

            $order = Order::where('id', $id)
                ->where('customer_id', $userId)
                ->firstOrFail();

            return response()->json($order);

        } catch (\Exception $e) {
            Log::error('Error fetching order: ' . $e->getMessage());
            return response()->json([
                'status' => 'error',
                'message' => 'Order not found'
            ], 404);
        }
    }

    public function adminIndex()
    {
        try {
            $orders = Order::with('customer')
                ->orderBy('created_at', 'desc')
                ->get();

            return response()->json($orders);

        } catch (\Exception $e) {
            Log::error('Error fetching admin orders: ' . $e->getMessage());
            return response()->json([
                'status' => 'error',
                'message' => 'Failed to fetch orders'
            ], 500);
        }
    }
}