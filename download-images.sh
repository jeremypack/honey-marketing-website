#!/bin/bash

# Create images directory if it doesn't exist
mkdir -p images

# Download images from Unsplash
echo "Downloading honey business images..."

# Beekeeper image - professional beekeeper with hives
curl -L "https://images.unsplash.com/photo-1516979187457-637abb4f9353?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" -o images/beekeeper.jpg

# Wildflower honey - honey jar with flowers
curl -L "https://images.unsplash.com/photo-1587049352853-b8ae5c4f7f8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" -o images/wildflower-honey.jpg

# Clover honey - classic honey presentation
curl -L "https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" -o images/clover-honey.jpg

# Orange blossom honey - citrus honey with oranges
curl -L "https://images.unsplash.com/photo-1576066767128-83d6fde4e6c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" -o images/orange-blossom.jpg

echo "Images downloaded successfully!"
ls -la images/