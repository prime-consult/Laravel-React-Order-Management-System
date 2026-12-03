<?php

namespace Database\Seeders;

use App\Models\Product;
use Illuminate\Database\Seeder;

class ProductSeeder extends Seeder
{
    public function run()
    {
        $products = [
            [
                'name' => 'ProDesk X500',
                'description' => 'Powerful desktop workstation with Intel Core i7, 16GB RAM, and 512GB SSD. Ideal for developers and creators.',
                'price' => 899.99,
                'category' => 'desktop',
                'brand' => 'Dell',
                'shipping' => true,
                'sku' => 'DSK-X500',
            ],
            [
                'name' => 'UltraBook Pro 14',
                'description' => 'Lightweight 14-inch laptop with long battery life, perfect for business travel.',
                'price' => 1249.00,
                'category' => 'laptop',
                'brand' => 'HP',
                'shipping' => true,
                'sku' => 'LTP-UB14',
            ],
            [
                'name' => 'MacStation M2',
                'description' => 'All-in-one desktop with M2 chip, stunning display, and silent operation.',
                'price' => 1599.00,
                'category' => 'desktop',
                'brand' => 'Apple',
                'shipping' => true,
                'sku' => 'DSK-M2',
            ],
            [
                'name' => 'FlexPad Tab 11',
                'description' => 'Versatile 11-inch tablet for notes, media, and light productivity.',
                'price' => 449.50,
                'category' => 'tablet',
                'brand' => 'Samsung',
                'shipping' => true,
                'sku' => 'TAB-FP11',
            ],
            [
                'name' => 'ClearView 27 Monitor',
                'description' => '27-inch QHD IPS monitor with thin bezels and adjustable stand.',
                'price' => 329.99,
                'category' => 'monitor',
                'brand' => 'Dell',
                'shipping' => true,
                'sku' => 'MON-CV27',
            ],
            [
                'name' => 'LaserJet Office 4200',
                'description' => 'Reliable office laser printer with duplex printing and network sharing.',
                'price' => 279.00,
                'category' => 'printer',
                'brand' => 'HP',
                'shipping' => true,
                'sku' => 'PRT-LJ42',
            ],
            [
                'name' => 'ScanPro Document 350',
                'description' => 'High-speed document scanner with OCR software included.',
                'price' => 199.99,
                'category' => 'scanner',
                'brand' => 'HP',
                'shipping' => true,
                'sku' => 'SCN-SP350',
            ],
            [
                'name' => 'GameBook Elite 16',
                'description' => '16-inch gaming laptop with dedicated GPU and high-refresh display.',
                'price' => 1899.00,
                'category' => 'laptop',
                'brand' => 'Dell',
                'shipping' => true,
                'sku' => 'LTP-GB16',
            ],
        ];

        foreach ($products as $product) {
            Product::updateOrCreate(
                ['sku' => $product['sku']],
                $product
            );
        }
    }
}