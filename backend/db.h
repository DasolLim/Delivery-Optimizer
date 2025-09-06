#pragma once
#include <vector>
#include <string>
#include <pqxx/pqxx>

struct Location
{
    int id;
    std::string address;
    double lat;
    double lon;
};

std::vector<Location> fetchLocations(pqxx::connection &conn);
std::vector<std::vector<double>> fetchDistanceMatrix(pqxx::connection &conn);
