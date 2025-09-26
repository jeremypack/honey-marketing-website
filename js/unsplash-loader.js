// Unsplash Image Loader for Pluckly Honey
// This script can dynamically load images from Unsplash based on search terms

class UnsplashLoader {
    constructor(accessKey = null) {
        // For demo purposes, we'll use Unsplash Source (no API key required)
        // For production, get a free API key from unsplash.com/developers
        this.baseUrl = 'https://source.unsplash.com';
        this.apiUrl = 'https://api.unsplash.com';
        this.accessKey = accessKey;
    }

    // Get image URL from Unsplash Source (simple, no API key needed)
    getImageUrl(width, height, searchTerm = '') {
        if (searchTerm) {
            return `${this.baseUrl}/${width}x${height}/?${searchTerm}`;
        }
        return `${this.baseUrl}/${width}x${height}/`;
    }

    // Load honey-themed images
    loadHoneyImages() {
        const imageConfigs = [
            { selector: '.beekeeper-img', search: 'beekeeper,honey,bee', width: 1000, height: 600 },
            { selector: '.wildflower-honey-img', search: 'honey,jar,wildflower', width: 800, height: 600 },
            { selector: '.clover-honey-img', search: 'honey,golden,jar', width: 800, height: 600 },
            { selector: '.orange-honey-img', search: 'honey,citrus,orange', width: 800, height: 600 }
        ];

        imageConfigs.forEach(config => {
            const img = document.querySelector(config.selector);
            if (img) {
                img.src = this.getImageUrl(config.width, config.height, config.search);
                img.loading = 'lazy'; // Optimize loading
            }
        });
    }

    // Advanced: Use Unsplash API for more control (requires API key)
    async searchImages(query, count = 1) {
        if (!this.accessKey) {
            console.warn('Unsplash API key required for search functionality');
            return null;
        }

        try {
            const response = await fetch(
                `${this.apiUrl}/search/photos?query=${query}&per_page=${count}&client_id=${this.accessKey}`
            );
            const data = await response.json();
            return data.results;
        } catch (error) {
            console.error('Error fetching from Unsplash API:', error);
            return null;
        }
    }
}

// Usage example:
// const unsplash = new UnsplashLoader();
// unsplash.loadHoneyImages();

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = UnsplashLoader;
}