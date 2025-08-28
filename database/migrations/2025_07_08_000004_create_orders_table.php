<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        Schema::create('orders', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('customer_id');
            $table->string('name');
            $table->string('address');
            $table->string('phone');
            $table->string('state');
            $table->text('notes')->nullable();
            $table->json('items');
            $table->decimal('total', 10, 2);
            $table->string('status')->default('Waiting confirmation');
            $table->timestamps();

            $table->foreign('customer_id')->references('id')->on('users');
        });
    }

    public function down()
    {
        Schema::dropIfExists('orders');
    }
};
