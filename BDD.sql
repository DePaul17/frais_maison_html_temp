-- 1. TABLE DES CATEGORIES
CREATE TABLE categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. TABLE DES PRODUITS
CREATE TABLE products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    price DECIMAL(10,2) NOT NULL,
    stock INT DEFAULT 0,
    category_id INT,
    image_url VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL
);

-- 3. INSERTION DES CATEGORIES
INSERT INTO categories (name, description) VALUES
('Fruits', 'Tous les fruits frais'),
('Légumes', 'Tous les légumes frais');

-- 4. INSERTION DES FRUITS
INSERT INTO products (name, description, price, stock, category_id, image_url) VALUES
('Pomme Gala', 'Pomme sucrée et croquante', 2.50, 100, 1, 'images/pomme_gala.jpg'),
('Banane', 'Banane jaune mûre et douce', 1.80, 150, 1, 'images/banane.jpg'),
('Orange', 'Orange juteuse riche en vitamine C', 2.20, 120, 1, 'images/orange.jpg'),
('Fraise', 'Fraises fraîches du jour', 4.90, 80, 1, 'images/fraise.jpg'),
('Mangue', 'Mangue bien mûre et parfumée', 3.50, 60, 1, 'images/mangue.jpg'),
('Ananas', 'Ananas entier frais et sucré', 3.90, 40, 1, 'images/ananas.jpg'),
('Pastèque', 'Pastèque fraîche 3kg', 5.50, 30, 1, 'images/pasteque.jpg'),
('Pêche', 'Pêche jaune juteuse', 3.10, 70, 1, 'images/peche.jpg');

-- 5. INSERTION DES LÉGUMES
INSERT INTO products (name, description, price, stock, category_id, image_url) VALUES
('Carotte', 'Carottes croquantes et fraîches', 1.20, 200, 2, 'images/carotte.jpg'),
('Tomate', 'Tomates rouges bien mûres', 2.40, 180, 2, 'images/tomate.jpg'),
('Concombre', 'Concombre frais de serre', 1.80, 100, 2, 'images/concombre.jpg'),
('Courgette', 'Courgettes vertes fraîches', 2.10, 110, 2, 'images/courgette.jpg'),
('Poivron Rouge', 'Poivrons rouges croquants', 2.90, 90, 2, 'images/poivron_rouge.jpg'),
('Pommes de terre', 'Pommes de terre variété Agata', 1.50, 300, 2, 'images/pomme_terre.jpg'),
('Brocoli', 'Brocoli vert de saison', 2.60, 70, 2, 'images/brocoli.jpg'),
('Oignon Jaune', 'Oignons jaunes secs', 1.10, 250, 2, 'images/oignon_jaune.jpg');

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    firstname VARCHAR(100) NOT NULL,
    lastname VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    address VARCHAR(255),
    city VARCHAR(150),
    postal_code VARCHAR(20),
    role ENUM('client', 'admin') DEFAULT 'client',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 6. TABLE DES PANIERS
CREATE TABLE carts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    status ENUM('active', 'abandoned', 'completed') DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user_status (user_id, status) -- Index pour améliorer les performances des requêtes
);

-- 7. TABLE DES ARTICLES DU PANIER
CREATE TABLE cart_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    cart_id INT NOT NULL,
    product_id INT NOT NULL,
    quantity INT NOT NULL DEFAULT 1,
    price DECIMAL(10,2) NOT NULL, -- Prix au moment de l'ajout (pour historique)
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (cart_id) REFERENCES carts(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
    UNIQUE KEY unique_cart_product (cart_id, product_id) -- Un seul article par produit dans un panier
);

-- EXEMPLES DE REQUÊTES UTILES POUR LE SYSTÈME DE PANIER :

-- Créer un panier pour un utilisateur
-- INSERT INTO carts (user_id, status) VALUES (1, 'active');

-- Ajouter un produit au panier
-- INSERT INTO cart_items (cart_id, product_id, quantity, price) 
-- VALUES (1, 1, 2, (SELECT price FROM products WHERE id = 1))
-- ON DUPLICATE KEY UPDATE quantity = quantity + 2;

-- Récupérer le panier actif d'un utilisateur avec ses articles
-- SELECT c.id, c.user_id, c.status, 
--        ci.id as item_id, ci.product_id, ci.quantity, ci.price,
--        p.name, p.description, p.image_url, p.stock
-- FROM carts c
-- LEFT JOIN cart_items ci ON c.id = ci.cart_id
-- LEFT JOIN products p ON ci.product_id = p.id
-- WHERE c.user_id = 1 AND c.status = 'active';

-- Calculer le total du panier
-- SELECT SUM(ci.quantity * ci.price) as total
-- FROM cart_items ci
-- JOIN carts c ON ci.cart_id = c.id
-- WHERE c.user_id = 1 AND c.status = 'active';

-- Mettre à jour la quantité d'un article dans le panier
-- UPDATE cart_items SET quantity = 3 WHERE cart_id = 1 AND product_id = 1;

-- Supprimer un article du panier
-- DELETE FROM cart_items WHERE cart_id = 1 AND product_id = 1;

-- Finaliser un panier (passer à 'completed')
-- UPDATE carts SET status = 'completed' WHERE id = 1;

-- 8. TABLE DES COMMANDES
CREATE TABLE commandes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    cart_id INT NOT NULL,
    total DECIMAL(10,2) NOT NULL,
    status ENUM('pending', 'confirmed', 'delivered', 'cancelled') DEFAULT 'confirmed',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (cart_id) REFERENCES carts(id) ON DELETE CASCADE,
    INDEX idx_user_commande (user_id),
    INDEX idx_status (status)
);

-- 9. TABLE DES ARTICLES DE COMMANDE (pour garder l'historique même si le panier change)
CREATE TABLE commande_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    commande_id INT NOT NULL,
    product_id INT NOT NULL,
    quantity INT NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    product_name VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (commande_id) REFERENCES commandes(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE SET NULL
);

-- EXEMPLES DE REQUÊTES POUR LES COMMANDES :

-- Créer une commande à partir d'un panier
-- INSERT INTO commandes (user_id, cart_id, total, status)
-- VALUES (1, 1, (SELECT SUM(ci.quantity * ci.price) FROM cart_items ci WHERE ci.cart_id = 1), 'confirmed');

-- Insérer les articles de la commande
-- INSERT INTO commande_items (commande_id, product_id, quantity, price, product_name)
-- SELECT 1, ci.product_id, ci.quantity, ci.price, p.name
-- FROM cart_items ci
-- JOIN products p ON ci.product_id = p.id
-- WHERE ci.cart_id = 1;

