<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class ProductController extends Controller
{
    public function index()
    {
        return Product::all()->map(function ($product) {
            return [
                'id' => $product->id,
                'name' => $product->name,
                'description' => $product->description,
                'price' => (float) $product->price,
                'category' => $product->category,
                'sale_percentage' => $product->sale_percentage ? (int) $product->sale_percentage : null,
                'image_url' => $product->image_path ? Storage::url($product->image_path) : null,
            ];
        });
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'required|string',
            'price' => 'required|numeric|min:0',
            'category' => 'required|string|in:Summer,Winter,Spring,Autumn',
            'sale_percentage' => 'nullable|integer|min:0|max:100',
            'image' => 'nullable|image|max:2048',
        ]);

        $productData = $request->only(['name', 'description', 'price', 'category', 'sale_percentage']);

        if ($request->hasFile('image')) {
            $path = $request->file('image')->store('products', 'public');
            $productData['image_path'] = $path;
        }

        $product = Product::create($productData);

        return response()->json([
            'id' => $product->id,
            'name' => $product->name,
            'description' => $product->description,
            'price' => (float) $product->price,
            'category' => $product->category,
            'sale_percentage' => $product->sale_percentage ? (int) $product->sale_percentage : null,
            'image_url' => $product->image_path ? Storage::url($product->image_path) : null,
        ], 201);
    }

    public function update(Request $request, $id)
    {
        $product = Product::findOrFail($id);
        
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'required|string',
            'price' => 'required|numeric|min:0',
            'category' => 'required|string|in:Summer,Winter,Spring,Autumn',
            'sale_percentage' => 'nullable|integer|min:0|max:100',
            'image' => 'nullable|image|max:2048',
        ]);

        $productData = $request->only(['name', 'description', 'price', 'category', 'sale_percentage']);

        if ($request->hasFile('image')) {
            if ($product->image_path) {
                Storage::disk('public')->delete($product->image_path);
            }
            $path = $request->file('image')->store('products', 'public');
            $productData['image_path'] = $path;
        }

        $product->update($productData);

        return response()->json([
            'id' => $product->id,
            'name' => $product->name,
            'description' => $product->description,
            'price' => (float) $product->price,
            'category' => $product->category,
            'sale_percentage' => $product->sale_percentage ? (int) $product->sale_percentage : null,
            'image_url' => $product->image_path ? Storage::url($product->image_path) : null,
        ]);
    }

    public function destroy($id)
    {
        $product = Product::findOrFail($id);
        
        if ($product->image_path) {
            Storage::disk('public')->delete($product->image_path);
        }

        $product->delete();

        return response()->json(null, 204);
    }
}