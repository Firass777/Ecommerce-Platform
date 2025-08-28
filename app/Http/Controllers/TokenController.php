<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Tymon\JWTAuth\Facades\JWTAuth;
use App\Models\User;
use Illuminate\Support\Facades\Log;

class TokenController extends Controller
{
    public function getUserIdFromToken(Request $request)
    {
        try {
            $token = $request->bearerToken() ?? $request->query('token') ?? $request->input('token');

            if (!$token) {
                Log::warning('No token provided for /api/user-id');
                return response()->json([
                    'status' => 'error',
                    'message' => 'Token not provided'
                ], 400);
            }

            $payload = JWTAuth::setToken($token)->getPayload();
            $userId = $payload['sub'];

            $user = User::find($userId);

            if (!$user) {
                Log::warning("User not found for ID: {$userId}");
                return response()->json([
                    'status' => 'error',
                    'message' => 'User not found'
                ], 404);
            }

            return response()->json([
                'status' => 'success',
                'user_id' => $userId,
                'role' => $user->role
            ], 200);

        } catch (\Tymon\JWTAuth\Exceptions\TokenInvalidException $e) {
            Log::error('Invalid token provided: ' . $e->getMessage());
            return response()->json([
                'status' => 'error',
                'message' => 'Invalid token'
            ], 401);
        } catch (\Tymon\JWTAuth\Exceptions\TokenExpiredException $e) {
            Log::error('Token expired: ' . $e->getMessage());
            return response()->json([
                'status' => 'error',
                'message' => 'Token expired'
            ], 401);
        } catch (\Tymon\JWTAuth\Exceptions\JWTException $e) {
            Log::error('JWT error: ' . $e->getMessage());
            return response()->json([
                'status' => 'error',
                'message' => 'Token malformed or invalid'
            ], 400);
        } catch (\Exception $e) {
            Log::error('Unexpected error in TokenController: ' . $e->getMessage());
            return response()->json([
                'status' => 'error',
                'message' => 'An error occurred'
            ], 500);
        }
    }
}