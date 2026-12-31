// All products live here. To use your own photo, put it in public/products/
// and change the `image` path. Prices are in USD.
export const CATEGORIES = ['Electronics', 'Fashion', 'Home', 'Beauty'];

export const products = [
  { id: 'wireless-headphones', name: 'Wireless Headphones', category: 'Electronics', price: 89, rating: 4.7, stock: 14, featured: true, image: 'products/headphones.jpg',
    description: 'Over-ear headphones with soft cushions, clear sound and up to 30 hours of battery life on one charge.' },
  { id: 'smart-watch', name: 'Smart Watch', category: 'Electronics', price: 129, rating: 4.5, stock: 9, featured: false, image: 'products/watch.jpg',
    description: 'A slim round watch with a soft white strap. Tracks steps, sleep and heart rate, and shows your messages.' },
  { id: 'portable-speaker', name: 'Portable Speaker', category: 'Electronics', price: 54.5, rating: 4.4, stock: 20, featured: false, image: 'products/speaker.jpg',
    description: 'A compact Bluetooth speaker with a metal grille, a carry strap and enough volume to fill a room.' },
  { id: 'leather-backpack', name: 'Leather Backpack', category: 'Fashion', price: 64, rating: 4.6, stock: 12, featured: false, image: 'products/backpack.jpg',
    description: 'A roomy brown leather backpack with a zipped front pocket, two side pockets and a carry handle.' },
  { id: 'leather-sneakers', name: 'Leather Sneakers', category: 'Fashion', price: 72, rating: 4.8, stock: 8, featured: true, image: 'products/sneakers.jpg',
    description: 'White and tan low-tops with a cushioned sole and an orange heel, made for walking all day.' },
  { id: 'round-sunglasses', name: 'Round Sunglasses', category: 'Fashion', price: 28, rating: 4.2, stock: 25, featured: false, image: 'products/sunglasses.jpg',
    description: 'Thin gold-tone frames with dark green UV400 lenses. Comes with a soft pouch.' },
  { id: 'desk-lamp', name: 'Metal Desk Lamp', category: 'Home', price: 45, rating: 4.6, stock: 11, featured: false, image: 'products/lamp.jpg',
    description: 'A grey metal lamp with an adjustable head that points the light where you need it.' },
  { id: 'lounge-armchair', name: 'Lounge Armchair', category: 'Home', price: 249, rating: 4.9, stock: 3, featured: true, image: 'products/armchair.jpg',
    description: 'A cream armchair with a buttoned back, a soft seat and turned wooden legs.' },
  { id: 'ceramic-cups', name: 'Ceramic Cup Set', category: 'Home', price: 32, rating: 4.3, stock: 16, featured: false, image: 'products/cups.jpg',
    description: 'Hand-finished cups in speckled and plain glazes, for coffee, tea or the shelf. Set of four.' },
  { id: 'vitamin-c-serum', name: 'Vitamin C Serum', category: 'Beauty', price: 24, rating: 4.5, stock: 30, featured: true, image: 'products/serum.jpg',
    description: 'A light daily face serum that absorbs quickly and leaves skin feeling fresh. 30 ml.' },
  { id: 'uunsi-perfume', name: 'Uunsi Eau de Parfum', category: 'Beauty', price: 58, rating: 4.7, stock: 10, featured: false, image: 'products/perfume.jpg',
    description: 'A warm scent of amber, rose and soft smoke, inspired by traditional uunsi. 50 ml.' },
  { id: 'satin-lipstick', name: 'Satin Lipstick', category: 'Beauty', price: 16.5, rating: 4.1, stock: 22, featured: false, image: 'products/lipstick.jpg',
    description: 'A creamy rose-pink lipstick with a satin finish that stays comfortable for hours.' },
];

export const getProduct = (id) => products.find((p) => p.id === id);
