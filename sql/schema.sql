CREATE EXTENSION IF NOT EXISTS postgis;

CREATE TABLE user_delivery_points (
    id SERIAL PRIMARY KEY,
    address TEXT NOT NULL,
    geom GEOGRAPHY(Point, 4326),
    is_start_point BOOLEAN DEFAULT FALSE
);

CREATE INDEX idx_geom_gist ON user_delivery_points USING GIST (geom);
