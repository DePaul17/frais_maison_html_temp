// Gestion du panier (localStorage)
const Cart = {
    getItems() {
        const items = localStorage.getItem('cart');
        return items ? JSON.parse(items) : [];
    },

    saveItems(items) {
        localStorage.setItem('cart', JSON.stringify(items));
        this.updateCartCount();
    },

    addItem(product, quantity = 1) {
        const items = this.getItems();
        const existingItem = items.find(item => item.product.id === product.id);

        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            items.push({ product, quantity });
        }

        this.saveItems(items);
        return items;
    },

    removeItem(productId) {
        const items = this.getItems().filter(item => item.product.id !== productId);
        this.saveItems(items);
        return items;
    },

    updateQuantity(productId, quantity) {
        if (quantity <= 0) {
            return this.removeItem(productId);
        }

        const items = this.getItems().map(item => {
            if (item.product.id === productId) {
                item.quantity = quantity;
            }
            return item;
        });

        this.saveItems(items);
        return items;
    },

    clear() {
        localStorage.removeItem('cart');
        this.updateCartCount();
    },

    getTotal() {
        return this.getItems().reduce((total, item) => {
            return total + (item.product.price * item.quantity);
        }, 0);
    },

    getItemCount() {
        return this.getItems().reduce((count, item) => count + item.quantity, 0);
    },

    updateCartCount() {
        const count = this.getItemCount();
        const cartBadge = document.getElementById('cartCount');
        if (cartBadge) {
            cartBadge.textContent = count;
            cartBadge.style.display = count > 0 ? 'flex' : 'none';
        }
    }
};

// Données statiques des produits
const PRODUCTS = {
    fruits: [
        { id: 1, name: "Pomme Gala", description: "Pomme sucrée et croquante", price: 2.50, stock: 100, category_id: 1, image_url: "images/pomme_gala.jpg" },
        { id: 2, name: "Banane", description: "Banane jaune mûre et douce", price: 1.80, stock: 150, category_id: 1, image_url: "images/banane.jpg" },
        { id: 3, name: "Orange", description: "Orange juteuse riche en vitamine C", price: 2.20, stock: 120, category_id: 1, image_url: "images/orange.jpg" },
        { id: 4, name: "Fraise", description: "Fraises fraîches du jour", price: 4.90, stock: 80, category_id: 1, image_url: "images/fraise.jpg" },
        { id: 5, name: "Mangue", description: "Mangue bien mûre et parfumée", price: 3.50, stock: 60, category_id: 1, image_url: "images/mangue.jpg" },
        { id: 6, name: "Ananas", description: "Ananas entier frais et sucré", price: 3.90, stock: 40, category_id: 1, image_url: "images/ananas.jpg" },
        { id: 7, name: "Pastèque", description: "Pastèque fraîche 3kg", price: 5.50, stock: 30, category_id: 1, image_url: "images/pasteque.jpg" },
        { id: 8, name: "Pêche", description: "Pêche jaune juteuse", price: 3.10, stock: 70, category_id: 1, image_url: "images/peche.jpg" },
    ],
    legumes: [
        { id: 9, name: "Carotte", description: "Carottes croquantes et fraîches", price: 1.20, stock: 200, category_id: 2, image_url: "images/carotte.jpg" },
        { id: 10, name: "Tomate", description: "Tomates rouges bien mûres", price: 2.40, stock: 180, category_id: 2, image_url: "images/tomate.jpg" },
        { id: 11, name: "Concombre", description: "Concombre frais de serre", price: 1.80, stock: 100, category_id: 2, image_url: "images/concombre.jpg" },
        { id: 12, name: "Courgette", description: "Courgettes vertes fraîches", price: 2.10, stock: 110, category_id: 2, image_url: "images/courgette.jpg" },
        { id: 13, name: "Poivron Rouge", description: "Poivrons rouges croquants", price: 2.90, stock: 90, category_id: 2, image_url: "images/poivron_rouge.jpg" },
        { id: 14, name: "Pommes de terre", description: "Pommes de terre variété Agata", price: 1.50, stock: 300, category_id: 2, image_url: "images/pomme_terre.jpg" },
        { id: 15, name: "Brocoli", description: "Brocoli vert de saison", price: 2.60, stock: 70, category_id: 2, image_url: "images/brocoli.jpg" },
        { id: 16, name: "Oignon Jaune", description: "Oignons jaunes secs", price: 1.10, stock: 250, category_id: 2, image_url: "images/oignon_jaune.jpg" },
    ]
};

// Fonctions utilitaires
function getImageUrl(product) {
    if (product.image_url && product.image_url.startsWith("images/")) {
        return `../${product.image_url}`;
    }
    if (product.image_url && (product.image_url.startsWith("http://") || product.image_url.startsWith("https://"))) {
        return product.image_url;
    }
    return product.category_id === 2 ? "../assets/vegetables.jpg" : "../assets/fruits.jpg";
}

function showToast(message, type = 'success') {
    // Simple toast notification
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    toast.style.cssText = `
        position: fixed;
        top: 5rem;
        right: 1rem;
        padding: 1rem 1.5rem;
        background: ${type === 'success' ? 'var(--primary)' : 'var(--destructive)'};
        color: white;
        border-radius: var(--radius);
        box-shadow: var(--shadow-medium);
        z-index: 1000;
        animation: slideIn 0.3s ease;
    `;
    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Initialisation
document.addEventListener('DOMContentLoaded', function() {
    // Menu mobile toggle
    const menuToggle = document.getElementById('menuToggle');
    const navMobile = document.getElementById('navMobile');
    
    if (menuToggle && navMobile) {
        menuToggle.addEventListener('click', () => {
            navMobile.classList.toggle('active');
        });
    }

    // Mettre à jour le compteur du panier
    Cart.updateCartCount();

    // Mettre à jour l'année dans le footer
    const currentYear = document.getElementById('currentYear');
    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }

    // Smooth scroll pour les ancres
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href.length > 1) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });
});

// Export pour utilisation dans d'autres fichiers
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { Cart, PRODUCTS, getImageUrl, showToast };
}

