<?php

namespace App\Http\Controllers;

use App\Models\Order;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Http\Response;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;

class OrderController extends Controller
{
    public function store(Request $request): Response
    {
        $fields = $request->validate([
            'items' => 'required|array|min:1',
            'items.*.product_id' => 'required|integer|exists:products,id',
            'items.*.quantity' => 'required|integer|min:1',
            'shipping_address' => 'nullable|string|max:500',
            'notes' => 'nullable|string|max:1000',
        ]);

        $user = $request->user();
        $total = 0;
        $lineItems = [];

        foreach ($fields['items'] as $item) {
            $product = Product::findOrFail($item['product_id']);
            $quantity = (int) $item['quantity'];
            $lineTotal = (float) $product->price * $quantity;
            $total += $lineTotal;

            $lineItems[] = [
                'product_id' => $product->id,
                'product_name' => $product->name,
                'unit_price' => $product->price,
                'quantity' => $quantity,
            ];
        }

        $order = DB::transaction(function () use ($user, $fields, $total, $lineItems) {
            $order = Order::create([
                'user_id' => $user->id,
                'status' => 'pending',
                'total' => $total,
                'shipping_address' => $fields['shipping_address'] ?? null,
                'notes' => $fields['notes'] ?? null,
            ]);

            foreach ($lineItems as $line) {
                $order->items()->create($line);
            }

            return $order->load('items');
        });

        return response([
            'message' => 'Order placed successfully',
            'order' => $order,
        ], 201);
    }

    public function index(Request $request): \Illuminate\Http\JsonResponse
    {
        $user = $request->user();

        if ($user->isAdmin()) {
            $orders = Order::with(['user:id,name,email', 'items'])
                ->orderByDesc('created_at')
                ->get();
        } else {
            $orders = Order::with('items')
                ->where('user_id', $user->id)
                ->orderByDesc('created_at')
                ->get();
        }

        return response()->json($orders);
    }

    public function show(Request $request, Order $order): \Illuminate\Http\JsonResponse|Response
    {
        $user = $request->user();

        if (!$user->isAdmin() && $order->user_id !== $user->id) {
            return response(['message' => 'Forbidden'], 403);
        }

        $order->load(['items', 'user:id,name,email']);

        return response()->json($order);
    }

    public function updateStatus(Request $request, Order $order): \Illuminate\Http\JsonResponse|Response
    {
        $user = $request->user();

        if (!$user->isAdmin()) {
            return response(['message' => 'Forbidden'], 403);
        }

        $fields = $request->validate([
            'status' => ['required', 'string', Rule::in(Order::STATUSES)],
        ]);

        $order->update(['status' => $fields['status']]);
        $order->load(['items', 'user:id,name,email']);

        return response()->json([
            'message' => 'Order status updated',
            'order' => $order,
        ]);
    }
}