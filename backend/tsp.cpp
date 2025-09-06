#include "tsp.h"
#include <limits>

std::vector<int> nearestNeighborTSP(const std::vector<std::vector<double>> &distMatrix)
{
    int n = distMatrix.size();
    std::vector<bool> visited(n, false);
    std::vector<int> route;
    route.push_back(0); // start point
    visited[0] = true;

    for (int i = 1; i < n; i++)
    {
        int last = route.back();
        double bestDist = std::numeric_limits<double>::max();
        int next = -1;

        for (int j = 0; j < n; j++)
        {
            if (!visited[j] && distMatrix[last][j] < bestDist)
            {
                bestDist = distMatrix[last][j];
                next = j;
            }
        }
        route.push_back(next);
        visited[next] = true;
    }
    return route;
}

double calculateTotalDistance(const std::vector<int> &route, const std::vector<std::vector<double>> &distMatrix)
{
    double total = 0;
    for (size_t i = 0; i < route.size() - 1; i++)
    {
        total += distMatrix[route[i]][route[i + 1]];
    }
    return total;
}
