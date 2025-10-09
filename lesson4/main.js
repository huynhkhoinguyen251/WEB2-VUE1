const app = Vue.createApp({
    data: function() {
        return {
            product: 'Socks',
            description: 'These are the best socks for you right now!',
            image: 'assets/images/socks_blue.jpg',
            url: 'https://www.facebook.com',
            inStock: true,
            inventory: 9,
            onSale: true
        }
    }
})