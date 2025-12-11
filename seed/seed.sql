USE dish_search;

-- Clear existing
TRUNCATE TABLE orders;
TRUNCATE TABLE menu_items;
TRUNCATE TABLE restaurants;

-- Restaurants
INSERT INTO restaurants (name, city) VALUES
('Hyderabadi Spice House', 'Hyderabad'),
('Biryani Hub', 'Hyderabad'),
('Tandoori Nights', 'Delhi'),
('Curry Palace', 'Bengaluru'),
('Spice Route', 'Mumbai'),
('Royal Biryani', 'Hyderabad'),
('Coastal Flavors', 'Chennai'),
('North Indian Dhaba', 'Delhi'),
('Kebab & Rice', 'Hyderabad'),
('House of Biryani', 'Hyderabad');

-- Menu items
INSERT INTO menu_items (restaurant_id, name, price) VALUES
(1, 'Chicken Biryani', 220.00),
(1, 'Mutton Biryani', 300.00),
(2, 'Chicken Biryani', 180.00),
(2, 'Veg Biryani', 140.00),
(3, 'Chicken Biryani', 250.00),
(4, 'Chicken Biryani', 200.00),
(5, 'Beef Biryani', 280.00),
(6, 'Chicken Biryani', 210.00),
(7, 'Fish Biryani', 260.00),
(8, 'Mutton Biryani', 320.00),
(9, 'Chicken Biryani', 190.00),
(10, 'Chicken Biryani', 230.00);

-- Orders (for simplicity, multiple orders pointing to menu items)
-- We'll create repeated orders to simulate counts.
INSERT INTO orders (restaurant_id, menu_item_id, order_date) VALUES
(1, 1, NOW()),(1,1,NOW()),(1,1,NOW()), -- 3 orders at Hyderabadi Spice House chicken biryani
(2, 3, NOW()),(2,3,NOW()),(2,3,NOW()),(2,3,NOW()),(2,3,NOW()), -- 5 for Biryani Hub
(3,5,NOW()),(3,5,NOW()),(3,5,NOW()),(3,5,NOW()),(3,5,NOW()),(3,5,NOW()), -- 6
(4,6,NOW()),(4,6,NOW()), -- 2
(6,8,NOW()),(6,8,NOW()),(6,8,NOW()),(6,8,NOW()),(6,8,NOW()),(6,8,NOW()),(6,8,NOW()),(6,8,NOW()), -- 8
(9,11,NOW()),(9,11,NOW()),(9,11,NOW()),(9,11,NOW()), -- 4
(10,12,NOW()),(10,12,NOW()); -- 2
