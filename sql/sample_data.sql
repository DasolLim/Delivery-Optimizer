INSERT INTO user_delivery_points (address, geom, is_start_point)
VALUES
('Warehouse', ST_SetSRID(ST_Point(-79.3832, 43.6532), 4326), TRUE),
('123 Main St', ST_SetSRID(ST_Point(-79.3800, 43.6600), 4326), FALSE),
('56 King St', ST_SetSRID(ST_Point(-79.4000, 43.6500), 4326), FALSE),
('77 Queen Ave', ST_SetSRID(ST_Point(-79.3700, 43.6400), 4326), FALSE);
