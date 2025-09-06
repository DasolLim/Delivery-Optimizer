#include <iostream>
#include <pqxx/pqxx>
#include <nlohmann/json.hpp>
#include "db.h"
#include "tsp.h"

using json = nlohmann::json;

int main()
{
    try
    {
        pqxx::connection conn("dbname=yourdb user=postgres password=!Spider99 host=localhost port=5432");

        auto locations = fetchLocations(conn);
        auto distMatrix = fetchDistanceMatrix(conn);
        auto route = nearestNeighborTSP(distMatrix);
        double totalDist = calculateTotalDistance(route, distMatrix);

        // Build JSON object
        json output;
        output["route"] = json::array();
        for (int idx : route)
        {
            json loc;
            loc["address"] = locations[idx].address;
            loc["lat"] = locations[idx].lat;
            loc["lon"] = locations[idx].lon;
            output["route"].push_back(loc);
        }
        output["total_distance_km"] = totalDist;

        // Output as pure JSON
        std::cout << output.dump() << std::endl;
    }
    catch (const std::exception &e)
    {
        json error;
        error["error"] = e.what();
        std::cout << error.dump() << std::endl;
        return 1;
    }
}
