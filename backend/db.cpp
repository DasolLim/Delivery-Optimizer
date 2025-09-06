#include "db.h"
#include <iostream>
#include <pqxx/pqxx>

std::vector<Location> fetchLocations(pqxx::connection &conn)
{
    pqxx::work txn(conn);
    pqxx::result r = txn.exec(
        "SELECT id, address, ST_Y(geom::geometry) AS lat, ST_X(geom::geometry) AS lon "
        "FROM user_delivery_points ORDER BY is_start_point DESC");

    std::vector<Location> locations;
    for (auto row : r)
    {
        locations.push_back({row["id"].as<int>(),
                             row["address"].as<std::string>(),
                             row["lat"].as<double>(),
                             row["lon"].as<double>()});
    }
    return locations;
}

std::vector<std::vector<double>> fetchDistanceMatrix(pqxx::connection &conn)
{
    pqxx::work txn(conn);
    pqxx::result r = txn.exec(
        "SELECT a.id, b.id, ST_Distance(a.geom, b.geom) AS dist_m "
        "FROM user_delivery_points a, user_delivery_points b "
        "ORDER BY a.id, b.id");

    int n = static_cast<int>(sqrt(r.size()));
    std::vector<std::vector<double>> matrix(n, std::vector<double>(n));

    int idx = 0;
    for (int i = 0; i < n; i++)
    {
        for (int j = 0; j < n; j++, idx++)
        {
            matrix[i][j] = r[idx]["dist_m"].as<double>() / 1000.0; // convert meters to km
        }
    }
    return matrix;
}
