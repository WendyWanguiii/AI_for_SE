-- Seed data for Organic Input Marketplace MVP
-- This script creates sample data for demonstration purposes

-- Insert sample users (these would normally be created through Supabase Auth)
-- Note: In production, users would be created through the auth flow
INSERT INTO public.users (id, role, name, phone, email, location, farm_size_ha) VALUES
-- Farmers
('550e8400-e29b-41d4-a716-446655440001', 'farmer', 'John Smith', '+1234567890', 'john.smith@example.com', '{"lat": 40.7128, "lng": -74.0060, "address": "123 Farm Road, New York"}', 25.5),
('550e8400-e29b-41d4-a716-446655440002', 'farmer', 'Maria Garcia', '+1234567891', 'maria.garcia@example.com', '{"lat": 34.0522, "lng": -118.2437, "address": "456 Green Valley, California"}', 18.2),
('550e8400-e29b-41d4-a716-446655440003', 'farmer', 'Ahmed Hassan', '+1234567892', 'ahmed.hassan@example.com', '{"lat": 41.8781, "lng": -87.6298, "address": "789 Prairie Lane, Illinois"}', 42.0),
('550e8400-e29b-41d4-a716-446655440004', 'farmer', 'Sarah Johnson', '+1234567893', 'sarah.johnson@example.com', '{"lat": 29.7604, "lng": -95.3698, "address": "321 Harvest Way, Texas"}', 15.8),
('550e8400-e29b-41d4-a716-446655440005', 'farmer', 'Robert Brown', '+1234567894', 'robert.brown@example.com', '{"lat": 45.5152, "lng": -122.6784, "address": "654 Organic Farm, Oregon"}', 32.3),
('550e8400-e29b-41d4-a716-446655440006', 'farmer', 'Lisa Wang', '+1234567895', 'lisa.wang@example.com', '{"lat": 37.7749, "lng": -122.4194, "address": "987 Sustainable Fields, California"}', 28.7),
('550e8400-e29b-41d4-a716-446655440007', 'farmer', 'Michael Davis', '+1234567896', 'michael.davis@example.com', '{"lat": 39.7392, "lng": -104.9903, "address": "147 Rocky Mountain Farm, Colorado"}', 21.4),
('550e8400-e29b-41d4-a716-446655440008', 'farmer', 'Jennifer Wilson', '+1234567897', 'jennifer.wilson@example.com', '{"lat": 30.2672, "lng": -97.7431, "address": "258 Hill Country Ranch, Texas"}', 35.9),
('550e8400-e29b-41d4-a716-446655440009', 'farmer', 'David Martinez', '+1234567898', 'david.martinez@example.com', '{"lat": 33.4484, "lng": -112.0740, "address": "369 Desert Bloom Farm, Arizona"}', 19.6),
('550e8400-e29b-41d4-a716-446655440010', 'farmer', 'Emily Taylor', '+1234567899', 'emily.taylor@example.com', '{"lat": 47.6062, "lng": -122.3321, "address": "741 Pacific Northwest Farm, Washington"}', 26.1),

-- Suppliers
('650e8400-e29b-41d4-a716-446655440001', 'supplier', 'Green Earth Compost Co.', '+1987654321', 'contact@greenearthcompost.com', '{"lat": 40.7589, "lng": -73.9851, "address": "100 Industrial Way, New York"}', NULL),
('650e8400-e29b-41d4-a716-446655440002', 'supplier', 'BioFert Solutions Inc.', '+1987654322', 'sales@biofertsolutions.com', '{"lat": 34.0195, "lng": -118.4912, "address": "200 Biotech Park, California"}', NULL),
('650e8400-e29b-41d4-a716-446655440003', 'supplier', 'Natural Pest Control LLC', '+1987654323', 'info@naturalpestcontrol.com', '{"lat": 41.8500, "lng": -87.6500, "address": "300 Organic Drive, Illinois"}', NULL),
('650e8400-e29b-41d4-a716-446655440004', 'supplier', 'Regenerative Tools Co.', '+1987654324', 'orders@regen tools.com', '{"lat": 29.7604, "lng": -95.3698, "address": "400 Tool Street, Texas"}', NULL),
('650e8400-e29b-41d4-a716-446655440005', 'supplier', 'Premium Soil Amendments', '+1987654325', 'premium@soilamendments.com', '{"lat": 45.5152, "lng": -122.6784, "address": "500 Amendment Avenue, Oregon"}', NULL),

-- Admin
('750e8400-e29b-41d4-a716-446655440001', 'admin', 'Admin User', '+1555000000', 'admin@organicmarketplace.com', '{"lat": 40.7128, "lng": -74.0060, "address": "Admin Office"}', NULL);

-- Insert suppliers
INSERT INTO public.suppliers (id, user_id, verified, delivery_zones, rating_avg, rating_count, business_name, business_description, certifications) VALUES
('760e8400-e29b-41d4-a716-446655440001', '650e8400-e29b-41d4-a716-446655440001', true, 
 '{"type": "MultiPolygon", "coordinates": [[[[-74.5, 40.5], [-73.5, 40.5], [-73.5, 41.5], [-74.5, 41.5], [-74.5, 40.5]]]]}',
 4.5, 23, 'Green Earth Compost Co.', 
 'Premium organic compost made from food waste and agricultural residues. Certified organic by USDA.',
 ARRAY['USDA Organic', 'OMRI Listed']),

('760e8400-e29b-41d4-a716-446655440002', '650e8400-e29b-41d4-a716-446655440002', true,
 '{"type": "MultiPolygon", "coordinates": [[[[-119.0, 33.0], [-118.0, 33.0], [-118.0, 35.0], [-119.0, 35.0], [-119.0, 33.0]]]]}',
 4.2, 18, 'BioFert Solutions Inc.',
 'Specialized biofertilizers and microbial inoculants for sustainable agriculture.',
 ARRAY['USDA Organic', 'OMRI Listed', 'CDFA Certified']),

('760e8400-e29b-41d4-a716-446655440003', '650e8400-e29b-41d4-a716-446655440003', true,
 '{"type": "MultiPolygon", "coordinates": [[[[-88.0, 40.0], [-87.0, 40.0], [-87.0, 42.0], [-88.0, 42.0], [-88.0, 40.0]]]]}',
 4.7, 31, 'Natural Pest Control LLC',
 'Eco-friendly pest control solutions using beneficial insects and botanical extracts.',
 ARRAY['USDA Organic', 'EPA Registered']),

('760e8400-e29b-41d4-a716-446655440004', '650e8400-e29b-41d4-a716-446655440004', false,
 '{"type": "MultiPolygon", "coordinates": [[[[-96.0, 28.0], [-94.0, 28.0], [-94.0, 31.0], [-96.0, 31.0], [-96.0, 28.0]]]]}',
 4.0, 12, 'Regenerative Tools Co.',
 'Specialized tools and equipment for regenerative farming practices.',
 ARRAY['Manufacturer Certified']),

('760e8400-e29b-41d4-a716-446655440005', '650e8400-e29b-41d4-a716-446655440005', true,
 '{"type": "MultiPolygon", "coordinates": [[[[-123.0, 44.0], [-122.0, 44.0], [-122.0, 46.0], [-123.0, 46.0], [-123.0, 44.0]]]]}',
 4.3, 27, 'Premium Soil Amendments',
 'High-quality soil amendments and mineral supplements for optimal plant nutrition.',
 ARRAY['USDA Organic', 'OMRI Listed', 'WSDA Certified']);

-- Insert products
INSERT INTO public.products (id, supplier_id, name, category, description, price_per_unit, unit, stock_quantity, soil_targets, images) VALUES
-- Green Earth Compost Co. products
('770e8400-e29b-41d4-a716-446655440001', '760e8400-e29b-41d4-a716-446655440001', 'Premium Vegetable Compost', 'compost', 'High-quality compost made from food waste and agricultural residues. Rich in organic matter and beneficial microorganisms.', 25.00, 'cubic yard', 150, '{"ph_range": [6.0, 8.0], "nutrients": {"n": 1.5, "p": 0.8, "k": 1.2}, "organic_matter_target": 15}', ARRAY['https://example.com/images/compost1.jpg', 'https://example.com/images/compost1_detail.jpg']),

('770e8400-e29b-41d4-a716-446655440002', '760e8400-e29b-41d4-a716-446655440001', 'Mushroom Compost Blend', 'compost', 'Premium mushroom compost blended with peat moss and perlite. Excellent for improving soil structure and water retention.', 35.00, 'cubic yard', 75, '{"ph_range": [6.5, 7.5], "nutrients": {"n": 2.0, "p": 1.5, "k": 1.8}, "organic_matter_target": 20}', ARRAY['https://example.com/images/mushroom_compost.jpg']),

('770e8400-e29b-41d4-a716-446655440003', '760e8400-e29b-41d4-a716-446655440001', 'Worm Castings', 'compost', 'Pure worm castings - the ultimate soil conditioner. Rich in beneficial bacteria and plant-available nutrients.', 45.00, 'cubic foot', 200, '{"ph_range": [6.8, 7.2], "nutrients": {"n": 2.5, "p": 2.0, "k": 2.2}, "organic_matter_target": 25}', ARRAY['https://example.com/images/worm_castings.jpg']),

-- BioFert Solutions Inc. products
('770e8400-e29b-41d4-a716-446655440004', '760e8400-e29b-41d4-a716-446655440002', 'Nitrogen-Fixing Bacteria', 'biofertilizer', 'Rhizobium and Azospirillum bacteria for natural nitrogen fixation. Reduces need for synthetic nitrogen fertilizers.', 15.00, 'liter', 100, '{"ph_range": [6.0, 8.0], "nutrients": {"n": 0, "p": 0, "k": 0}, "nitrogen_fixing": true}', ARRAY['https://example.com/images/nitrogen_fixing.jpg']),

('770e8400-e29b-41d4-a716-446655440005', '760e8400-e29b-41d4-a716-446655440002', 'Mycorrhizal Fungi', 'biofertilizer', 'Endomycorrhizal fungi that form symbiotic relationships with plant roots, enhancing nutrient and water uptake.', 12.00, 'liter', 150, '{"ph_range": [5.5, 8.5], "nutrients": {"n": 0, "p": 0, "k": 0}, "mycorrhizal": true}', ARRAY['https://example.com/images/mycorrhizal.jpg']),

('770e8400-e29b-41d4-a716-446655440006', '760e8400-e29b-41d4-a716-446655440002', 'Phosphorus Solubilizing Bacteria', 'biofertilizer', 'Bacteria that convert insoluble phosphorus into plant-available forms, improving phosphorus uptake efficiency.', 18.00, 'liter', 80, '{"ph_range": [6.0, 7.5], "nutrients": {"n": 0, "p": 0, "k": 0}, "phosphorus_solubilizing": true}', ARRAY['https://example.com/images/phosphorus_bacteria.jpg']),

-- Natural Pest Control LLC products
('770e8400-e29b-41d4-a716-446655440007', '760e8400-e29b-41d4-a716-446655440003', 'Neem Oil Concentrate', 'biopesticide', 'Pure neem oil extract for natural pest control. Effective against aphids, whiteflies, and fungal diseases.', 22.00, 'liter', 120, '{"ph_range": [5.5, 8.0], "pest_control": ["aphids", "whiteflies", "fungal_diseases"]}', ARRAY['https://example.com/images/neem_oil.jpg']),

('770e8400-e29b-41d4-a716-446655440008', '760e8400-e29b-41d4-a716-446655440003', 'Beneficial Nematodes', 'biopesticide', 'Steinernema carpocapsae nematodes for biological control of soil-dwelling pests like grubs and caterpillars.', 35.00, 'million nematodes', 50, '{"ph_range": [5.0, 8.5], "pest_control": ["grubs", "caterpillars", "soil_pests"]}', ARRAY['https://example.com/images/nematodes.jpg']),

('770e8400-e29b-41d4-a716-446655440009', '760e8400-e29b-41d4-a716-446655440003', 'Ladybug Larvae', 'biopesticide', 'Live ladybug larvae for natural aphid control. Each order contains 1,000 larvae ready to feed on aphids.', 28.00, '1000 larvae', 75, '{"pest_control": ["aphids", "soft_bodied_insects"]}', ARRAY['https://example.com/images/ladybug_larvae.jpg']),

-- Regenerative Tools Co. products
('770e8400-e29b-41d4-a716-446655440010', '760e8400-e29b-41d4-a716-446655440004', 'No-Till Drill', 'tool', 'Precision no-till seed drill for minimal soil disturbance planting. Maintains soil structure and organic matter.', 2500.00, 'unit', 5, '{"soil_disturbance": "minimal", "applicable_soils": ["all"]}', ARRAY['https://example.com/images/no_till_drill.jpg']),

('770e8400-e29b-41d4-a716-446655440011', '760e8400-e29b-41d4-a716-446655440004', 'Cover Crop Roller', 'tool', 'Heavy-duty roller crimper for terminating cover crops without herbicides. Creates mulch layer for weed suppression.', 850.00, 'unit', 8, '{"soil_disturbance": "minimal", "weed_control": true}', ARRAY['https://example.com/images/cover_crop_roller.jpg']),

('770e8400-e29b-41d4-a716-446655440012', '760e8400-e29b-41d4-a716-446655440004', 'Soil Health Testing Kit', 'tool', 'Complete soil testing kit for pH, nutrients, and organic matter analysis. Includes instructions and interpretation guide.', 95.00, 'kit', 25, '{"testing_capabilities": ["ph", "npk", "organic_matter"]}', ARRAY['https://example.com/images/soil_test_kit.jpg']),

-- Premium Soil Amendments products
('770e8400-e29b-41d4-a716-446655440013', '760e8400-e29b-41d4-a716-446655440005', 'Rock Phosphate', 'biofertilizer', 'Natural rock phosphate for long-term phosphorus supply. Slow-release form provides phosphorus over several seasons.', 40.00, '50 lb bag', 60, '{"ph_range": [6.0, 7.5], "nutrients": {"n": 0, "p": 32, "k": 0}, "release_rate": "slow"}', ARRAY['https://example.com/images/rock_phosphate.jpg']),

('770e8400-e29b-41d4-a716-446655440014', '760e8400-e29b-41d4-a716-446655440005', 'Greensand', 'biofertilizer', 'Natural greensand for potassium and trace minerals. Contains glauconite for improved soil structure and water retention.', 35.00, '50 lb bag', 80, '{"ph_range": [6.5, 8.0], "nutrients": {"n": 0, "p": 1, "k": 7}, "trace_minerals": true}', ARRAY['https://example.com/images/greensand.jpg']),

('770e8400-e29b-41d4-a716-446655440015', '760e8400-e29b-41d4-a716-446655440005', 'Kelp Meal', 'biofertilizer', 'Dried kelp meal rich in micronutrients and plant growth hormones. Excellent for boosting plant vigor and stress resistance.', 25.00, '25 lb bag', 100, '{"ph_range": [6.0, 8.5], "nutrients": {"n": 1, "p": 0.5, "k": 2}, "micronutrients": true, "growth_hormones": true}', ARRAY['https://example.com/images/kelp_meal.jpg']),

-- Additional products for variety
('770e8400-e29b-41d4-a716-446655440016', '760e8400-e29b-41d4-a716-446655440001', 'Leaf Mold Compost', 'compost', 'Aged leaf mold compost for improving soil structure and water retention. Excellent for clay soils.', 20.00, 'cubic yard', 90, '{"ph_range": [6.5, 7.5], "nutrients": {"n": 0.8, "p": 0.3, "k": 0.5}, "organic_matter_target": 12, "soil_type": "clay"}', ARRAY['https://example.com/images/leaf_mold.jpg']),

('770e8400-e29b-41d4-a716-446655440017', '760e8400-e29b-41d4-a716-446655440002', 'Compost Tea Brewer', 'tool', 'Aerated compost tea brewing system for creating liquid organic fertilizer. Includes air pump and brewing instructions.', 150.00, 'unit', 15, '{"brewing_capacity": "5_gallons", "aeration": true}', ARRAY['https://example.com/images/compost_tea_brewer.jpg']),

('770e8400-e29b-41d4-a716-446655440018', '760e8400-e29b-41d4-a716-446655440003', 'Diatomaceous Earth', 'biopesticide', 'Food-grade diatomaceous earth for natural pest control. Effective against crawling insects like ants and beetles.', 18.00, '25 lb bag', 40, '{"ph_range": [6.0, 8.5], "pest_control": ["ants", "beetles", "crawling_insects"]}', ARRAY['https://example.com/images/diatomaceous_earth.jpg']),

('770e8400-e29b-41d4-a716-446655440019', '760e8400-e29b-41d4-a716-446655440004', 'Broadfork', 'tool', 'Heavy-duty broadfork for deep soil aeration without inversion. Maintains soil structure while improving drainage.', 120.00, 'unit', 20, '{"soil_disturbance": "minimal", "aeration_depth": "12_inches"}', ARRAY['https://example.com/images/broadfork.jpg']),

('770e8400-e29b-41d4-a716-446655440020', '760e8400-e29b-41d4-a716-446655440005', 'Gypsum Soil Amendment', 'biofertilizer', 'Natural gypsum for improving soil structure and reducing compaction. Especially beneficial for clay soils.', 30.00, '50 lb bag', 70, '{"ph_range": [6.0, 8.5], "nutrients": {"n": 0, "p": 0, "k": 0, "ca": 23, "s": 18}, "soil_type": "clay"}', ARRAY['https://example.com/images/gypsum.jpg']),

('770e8400-e29b-41d4-a716-446655440021', '760e8400-e29b-41d4-a716-446655440001', 'Biochar Amendment', 'compost', 'Premium biochar made from sustainable wood sources. Improves water retention and provides habitat for beneficial microbes.', 55.00, 'cubic yard', 45, '{"ph_range": [6.0, 8.0], "nutrients": {"n": 0.5, "p": 0.2, "k": 0.8}, "water_retention": "high", "microbe_habitat": true}', ARRAY['https://example.com/images/biochar.jpg']),

('770e8400-e29b-41d4-a716-446655440022', '760e8400-e29b-41d4-a716-446655440002', 'Plant Growth Promoter', 'biofertilizer', 'Liquid plant growth promoter containing beneficial bacteria and plant hormones. Enhances root development and stress tolerance.', 28.00, 'liter', 85, '{"ph_range": [5.5, 8.0], "nutrients": {"n": 0, "p": 0, "k": 0}, "growth_hormones": true, "stress_tolerance": true}', ARRAY['https://example.com/images/growth_promoter.jpg']),

('770e8400-e29b-41d4-a716-446655440023', '760e8400-e29b-41d4-a716-446655440003', 'Bacillus Thuringiensis', 'biopesticide', 'BT bacteria for controlling caterpillar pests. Safe for beneficial insects and humans.', 24.00, 'liter', 65, '{"ph_range": [6.0, 8.5], "pest_control": ["caterpillars", "moth_larvae"]}', ARRAY['https://example.com/images/bt_bacteria.jpg']),

('770e8400-e29b-41d4-a716-446655440024', '760e8400-e29b-41d4-a716-446655440004', 'Seed Spreader', 'tool', 'Precision seed spreader for cover crops and small seeds. Adjustable settings for different seed sizes.', 180.00, 'unit', 12, '{"seed_capacity": "50_lbs", "adjustable_settings": true}', ARRAY['https://example.com/images/seed_spreader.jpg']),

('770e8400-e29b-41d4-a716-446655440025', '760e8400-e29b-41d4-a716-446655440005', 'Humic Acid', 'biofertilizer', 'Concentrated humic acid for improving nutrient availability and soil structure. Derived from leonardite.', 42.00, 'gallon', 55, '{"ph_range": [5.5, 8.5], "nutrients": {"n": 0, "p": 0, "k": 0}, "nutrient_availability": "improved"}', ARRAY['https://example.com/images/humic_acid.jpg']);

-- Insert soil tests for farmers
INSERT INTO public.soil_tests (id, farmer_id, ph, organic_matter, nitrogen, phosphorus, potassium, test_date, location, lab_name, test_method) VALUES
('780e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440001', 6.2, 2.1, 45, 18, 120, '2024-01-15', '{"lat": 40.7128, "lng": -74.0060, "field_name": "North Field"}', 'AgriTest Labs', 'Standard Soil Analysis'),
('780e8400-e29b-41d4-a716-446655440002', '550e8400-e29b-41d4-a716-446655440002', 5.8, 1.8, 38, 15, 95, '2024-01-20', '{"lat": 34.0522, "lng": -118.2437, "field_name": "Main Field"}', 'California Soil Services', 'Standard Soil Analysis'),
('780e8400-e29b-41d4-a716-446655440003', '550e8400-e29b-41d4-a716-446655440003', 6.5, 3.2, 52, 22, 145, '2024-01-25', '{"lat": 41.8781, "lng": -87.6298, "field_name": "Prairie Field"}', 'Midwest Agricultural Testing', 'Standard Soil Analysis'),
('780e8400-e29b-41d4-a716-446655440004', '550e8400-e29b-41d4-a716-446655440004', 7.1, 2.5, 41, 19, 110, '2024-02-01', '{"lat": 29.7604, "lng": -95.3698, "field_name": "South Field"}', 'Texas Soil Analysis', 'Standard Soil Analysis'),
('780e8400-e29b-41d4-a716-446655440005', '550e8400-e29b-41d4-a716-446655440005', 6.8, 4.1, 58, 25, 165, '2024-02-05', '{"lat": 45.5152, "lng": -122.6784, "field_name": "Organic Field"}', 'Pacific Northwest Labs', 'Standard Soil Analysis'),
('780e8400-e29b-41d4-a716-446655440006', '550e8400-e29b-41d4-a716-446655440006', 6.0, 2.8, 47, 20, 125, '2024-02-10', '{"lat": 37.7749, "lng": -122.4194, "field_name": "Sustainable Field"}', 'California Soil Services', 'Standard Soil Analysis'),
('780e8400-e29b-41d4-a716-446655440007', '550e8400-e29b-41d4-a716-446655440007', 6.3, 2.3, 44, 17, 105, '2024-02-15', '{"lat": 39.7392, "lng": -104.9903, "field_name": "Mountain Field"}', 'Rocky Mountain Testing', 'Standard Soil Analysis'),
('780e8400-e29b-41d4-a716-446655440008', '550e8400-e29b-41d4-a716-446655440008', 7.0, 3.5, 55, 24, 155, '2024-02-20', '{"lat": 30.2672, "lng": -97.7431, "field_name": "Hill Country Field"}', 'Texas Soil Analysis', 'Standard Soil Analysis'),
('780e8400-e29b-41d4-a716-446655440009', '550e8400-e29b-41d4-a716-446655440009', 5.5, 1.5, 35, 12, 85, '2024-02-25', '{"lat": 33.4484, "lng": -112.0740, "field_name": "Desert Field"}', 'Southwest Soil Labs', 'Standard Soil Analysis'),
('780e8400-e29b-41d4-a716-446655440010', '550e8400-e29b-41d4-a716-446655440010', 6.7, 3.8, 61, 26, 170, '2024-03-01', '{"lat": 47.6062, "lng": -122.3321, "field_name": "Pacific Field"}', 'Pacific Northwest Labs', 'Standard Soil Analysis');

-- Insert some orders
INSERT INTO public.orders (id, farmer_id, supplier_id, status, products, total_estimated, delivery_address, delivery_date, notes) VALUES
('790e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440001', '760e8400-e29b-41d4-a716-446655440001', 'delivered',
 '[{"product_id": "770e8400-e29b-41d4-a716-446655440001", "quantity": 5, "unit_price": 25.00}]',
 125.00, '{"lat": 40.7128, "lng": -74.0060, "address": "123 Farm Road, New York", "instructions": "Leave at gate"}',
 '2024-03-15', 'First order - very satisfied with quality'),

('790e8400-e29b-41d4-a716-446655440002', '550e8400-e29b-41d4-a716-446655440002', '760e8400-e29b-41d4-a716-446655440002', 'confirmed',
 '[{"product_id": "770e8400-e29b-41d4-a716-446655440004", "quantity": 2, "unit_price": 15.00}]',
 30.00, '{"lat": 34.0522, "lng": -118.2437, "address": "456 Green Valley, California", "instructions": "Call before delivery"}',
 '2024-03-20', 'Looking forward to trying biofertilizers'),

('790e8400-e29b-41d4-a716-446655440003', '550e8400-e29b-41d4-a716-446655440003', '760e8400-e29b-41d4-a716-446655440003', 'pending',
 '[{"product_id": "770e8400-e29b-41d4-a716-446655440007", "quantity": 3, "unit_price": 22.00}]',
 66.00, '{"lat": 41.8781, "lng": -87.6298, "address": "789 Prairie Lane, Illinois", "instructions": "Weekday delivery preferred"}',
 '2024-03-25', 'Need natural pest control for aphids');

-- Insert reviews
INSERT INTO public.reviews (id, product_id, farmer_id, order_id, rating, text, photo_ids) VALUES
('800e8400-e29b-41d4-a716-446655440001', '770e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440001', '790e8400-e29b-41d4-a716-446655440001', 5, 'Excellent compost! My tomatoes have never looked better. Great quality and fast delivery.', ARRAY['https://example.com/images/review_compost1.jpg']),

('800e8400-e29b-41d4-a716-446655440002', '770e8400-e29b-41d4-a716-446655440002', '550e8400-e29b-41d4-a716-446655440002', NULL, 4, 'Good mushroom compost, helped improve my clay soil structure. Would recommend.', ARRAY['https://example.com/images/review_mushroom_compost.jpg']),

('800e8400-e29b-41d4-a716-446655440003', '770e8400-e29b-41d4-a716-446655440003', '550e8400-e29b-41d4-a716-446655440003', NULL, 5, 'Worm castings are amazing! Plants are thriving and soil is much healthier.', ARRAY['https://example.com/images/review_worm_castings.jpg']),

('800e8400-e29b-41d4-a716-446655440004', '770e8400-e29b-41d4-a716-446655440004', '550e8400-e29b-41d4-a716-446655440004', '790e8400-e29b-41d4-a716-446655440002', 4, 'Nitrogen-fixing bacteria worked well on my beans. Reduced need for synthetic fertilizers.', ARRAY['https://example.com/images/review_nitrogen_bacteria.jpg']),

('800e8400-e29b-41d4-a716-446655440005', '770e8400-e29b-41d4-a716-446655440005', '550e8400-e29b-41d4-a716-446655440005', NULL, 5, 'Mycorrhizal fungi made a huge difference in plant root development. Highly recommend!', ARRAY['https://example.com/images/review_mycorrhizal.jpg']),

('800e8400-e29b-41d4-a716-446655440006', '770e8400-e29b-41d4-a716-446655440006', '550e8400-e29b-41d4-a716-446655440006', NULL, 4, 'Phosphorus bacteria helped with nutrient uptake. Good value for money.', ARRAY['https://example.com/images/review_phosphorus_bacteria.jpg']),

('800e8400-e29b-41d4-a716-446655440007', '770e8400-e29b-41d4-a716-446655440007', '550e8400-e29b-41d4-a716-446655440007', NULL, 5, 'Neem oil is very effective against aphids. Organic and safe for beneficial insects.', ARRAY['https://example.com/images/review_neem_oil.jpg']),

('800e8400-e29b-41d4-a716-446655440008', '770e8400-e29b-41d4-a716-446655440008', '550e8400-e29b-41d4-a716-446655440008', NULL, 4, 'Beneficial nematodes worked well for grub control. Easy to apply.', ARRAY['https://example.com/images/review_nematodes.jpg']),

('800e8400-e29b-41d4-a716-446655440009', '770e8400-e29b-41d4-a716-446655440009', '550e8400-e29b-41d4-a716-446655440009', NULL, 5, 'Ladybug larvae were fantastic for aphid control. Kids loved watching them work!', ARRAY['https://example.com/images/review_ladybug_larvae.jpg']),

('800e8400-e29b-41d4-a716-446655440010', '770e8400-e29b-41d4-a716-446655440010', '550e8400-e29b-41d4-a716-446655440010', NULL, 4, 'No-till drill is well-built and does exactly what it promises. Great investment.', ARRAY['https://example.com/images/review_no_till_drill.jpg']),

('800e8400-e29b-41d4-a716-446655440011', '770e8400-e29b-41d4-a716-446655440011', '550e8400-e29b-41d4-a716-446655440011', NULL, 5, 'Cover crop roller is essential for no-till farming. Very effective at crimping.', ARRAY['https://example.com/images/review_cover_crop_roller.jpg']),

('800e8400-e29b-41d4-a716-446655440012', '770e8400-e29b-41d4-a716-446655440012', '550e8400-e29b-41d4-a716-446655440012', NULL, 4, 'Soil testing kit is comprehensive and easy to use. Good for regular monitoring.', ARRAY['https://example.com/images/review_soil_test_kit.jpg']),

('800e8400-e29b-41d4-a716-446655440013', '770e8400-e29b-41d4-a716-446655440013', '550e8400-e29b-41d4-a716-446655440013', NULL, 3, 'Rock phosphate is slow-release as advertised. Takes time to see results but worth it.', ARRAY['https://example.com/images/review_rock_phosphate.jpg']),

('800e8400-e29b-41d4-a716-446655440014', '770e8400-e29b-41d4-a716-446655440014', '550e8400-e29b-41d4-a716-446655440014', NULL, 4, 'Greensand improved my soil structure significantly. Good source of potassium.', ARRAY['https://example.com/images/review_greensand.jpg']),

('800e8400-e29b-41d4-a716-446655440015', '770e8400-e29b-41d4-a716-446655440015', '550e8400-e29b-41d4-a716-446655440015', NULL, 5, 'Kelp meal is excellent for plant vigor. Plants look much healthier after application.', ARRAY['https://example.com/images/review_kelp_meal.jpg']),

('800e8400-e29b-41d4-a716-446655440016', '770e8400-e29b-41d4-a716-446655440016', '550e8400-e29b-41d4-a716-446655440016', NULL, 4, 'Leaf mold compost is perfect for my clay soil. Improved drainage significantly.', ARRAY['https://example.com/images/review_leaf_mold.jpg']),

('800e8400-e29b-41d4-a716-446655440017', '770e8400-e29b-41d4-a716-446655440017', '550e8400-e29b-41d4-a716-446655440017', NULL, 5, 'Compost tea brewer is easy to use and makes excellent liquid fertilizer.', ARRAY['https://example.com/images/review_compost_tea_brewer.jpg']),

('800e8400-e29b-41d4-a716-446655440018', '770e8400-e29b-41d4-a716-446655440018', '550e8400-e29b-41d4-a716-446655440018', NULL, 4, 'Diatomaceous earth is very effective against ants. Safe and organic.', ARRAY['https://example.com/images/review_diatomaceous_earth.jpg']),

('800e8400-e29b-41d4-a716-446655440019', '770e8400-e29b-41d4-a716-446655440019', '550e8400-e29b-41d4-a716-446655440019', NULL, 5, 'Broadfork is excellent for soil aeration. Well-made and durable.', ARRAY['https://example.com/images/review_broadfork.jpg']),

('800e8400-e29b-41d4-a716-446655440020', '770e8400-e29b-41d4-a716-446655440020', '550e8400-e29b-41d4-a716-446655440020', NULL, 4, 'Gypsum helped break up my clay soil compaction. Good amendment.', ARRAY['https://example.com/images/review_gypsum.jpg']);

-- Insert impact logs for demonstration
INSERT INTO public.impact_logs (id, farmer_id, product_id, date, metric_type, value, unit, notes) VALUES
('810e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440001', '770e8400-e29b-41d4-a716-446655440001', '2024-01-15', 'soil_score', 65.2, 'score', 'Initial soil test before compost application'),
('810e8400-e29b-41d4-a716-446655440002', '550e8400-e29b-41d4-a716-446655440001', '770e8400-e29b-41d4-a716-446655440001', '2024-04-15', 'soil_score', 72.8, 'score', '3 months after compost application'),
('810e8400-e29b-41d4-a716-446655440003', '550e8400-e29b-41d4-a716-446655440001', '770e8400-e29b-41d4-a716-446655440001', '2024-07-15', 'soil_score', 78.5, 'score', '6 months after compost application'),
('810e8400-e29b-41d4-a716-446655440004', '550e8400-e29b-41d4-a716-446655440001', '770e8400-e29b-41d4-a716-446655440001', '2024-07-15', 'yield_est', 15.2, '%', 'Estimated yield increase from baseline'),
('810e8400-e29b-41d4-a716-446655440005', '550e8400-e29b-41d4-a716-446655440002', '770e8400-e29b-41d4-a716-446655440004', '2024-01-20', 'soil_score', 58.7, 'score', 'Initial soil test before biofertilizer application'),
('810e8400-e29b-41d4-a716-446655440006', '550e8400-e29b-41d4-a716-446655440002', '770e8400-e29b-41d4-a716-446655440004', '2024-04-20', 'soil_score', 66.3, 'score', '3 months after biofertilizer application'),
('810e8400-e29b-41d4-a716-446655440007', '550e8400-e29b-41d4-a716-446655440002', '770e8400-e29b-41d4-a716-446655440004', '2024-07-20', 'soil_score', 71.9, 'score', '6 months after biofertilizer application'),
('810e8400-e29b-41d4-a716-446655440008', '550e8400-e29b-41d4-a716-446655440002', '770e8400-e29b-41d4-a716-446655440004', '2024-07-20', 'yield_est', 12.8, '%', 'Estimated yield increase from baseline'),
('810e8400-e29b-41d4-a716-446655440009', '550e8400-e29b-41d4-a716-446655440003', '770e8400-e29b-41d4-a716-446655440007', '2024-01-25', 'soil_score', 75.4, 'score', 'Initial soil test before neem oil application'),
('810e8400-e29b-41d4-a716-446655440010', '550e8400-e29b-41d4-a716-446655440003', '770e8400-e29b-41d4-a716-446655440007', '2024-04-25', 'soil_score', 77.8, 'score', '3 months after pest control application'),
('810e8400-e29b-41d4-a716-446655440011', '550e8400-e29b-41d4-a716-446655440003', '770e8400-e29b-41d4-a716-446655440007', '2024-07-25', 'soil_score', 79.2, 'score', '6 months after pest control application'),
('810e8400-e29b-41d4-a716-446655440012', '550e8400-e29b-41d4-a716-446655440003', '770e8400-e29b-41d4-a716-446655440007', '2024-07-25', 'yield_est', 8.5, '%', 'Estimated yield increase from reduced pest damage'),
('810e8400-e29b-41d4-a716-446655440013', '550e8400-e29b-41d4-a716-446655440004', '770e8400-e29b-41d4-a716-446655440013', '2024-02-01', 'soil_score', 62.1, 'score', 'Initial soil test before rock phosphate application'),
('810e8400-e29b-41d4-a716-446655440014', '550e8400-e29b-41d4-a716-446655440004', '770e8400-e29b-41d4-a716-446655440013', '2024-05-01', 'soil_score', 68.7, 'score', '3 months after rock phosphate application'),
('810e8400-e29b-41d4-a716-446655440015', '550e8400-e29b-41d4-a716-446655440004', '770e8400-e29b-41d4-a716-446655440013', '2024-08-01', 'soil_score', 73.4, 'score', '6 months after rock phosphate application'),
('810e8400-e29b-41d4-a716-446655440016', '550e8400-e29b-41d4-a716-446655440004', '770e8400-e29b-41d4-a716-446655440013', '2024-08-01', 'yield_est', 11.3, '%', 'Estimated yield increase from improved phosphorus availability'),
('810e8400-e29b-41d4-a716-446655440017', '550e8400-e29b-41d4-a716-446655440005', '770e8400-e29b-41d4-a716-446655440015', '2024-02-05', 'soil_score', 82.6, 'score', 'Initial soil test before kelp meal application'),
('810e8400-e29b-41d4-a716-446655440018', '550e8400-e29b-41d4-a716-446655440005', '770e8400-e29b-41d4-a716-446655440015', '2024-05-05', 'soil_score', 85.2, 'score', '3 months after kelp meal application'),
('810e8400-e29b-41d4-a716-446655440019', '550e8400-e29b-41d4-a716-446655440005', '770e8400-e29b-41d4-a716-446655440015', '2024-08-05', 'soil_score', 87.8, 'score', '6 months after kelp meal application'),
('810e8400-e29b-41d-4-a716-446655440020', '550e8400-e29b-41d4-a716-446655440005', '770e8400-e29b-41d4-a716-446655440015', '2024-08-05', 'yield_est', 18.7, '%', 'Estimated yield increase from improved plant vigor');

-- Update supplier ratings based on reviews
UPDATE public.suppliers 
SET rating_avg = (
    SELECT AVG(r.rating)::DECIMAL(3,2)
    FROM public.reviews r
    JOIN public.products p ON p.id = r.product_id
    WHERE p.supplier_id = suppliers.id
),
rating_count = (
    SELECT COUNT(*)
    FROM public.reviews r
    JOIN public.products p ON p.id = r.product_id
    WHERE p.supplier_id = suppliers.id
)
WHERE id IN (
    SELECT DISTINCT p.supplier_id
    FROM public.products p
    JOIN public.reviews r ON r.product_id = p.id
);
