#pragma once
#include <vector>
#include <utility>

std::vector<int> nearestNeighborTSP(const std::vector<std::vector<double>> &distMatrix);
double calculateTotalDistance(const std::vector<int> &route, const std::vector<std::vector<double>> &distMatrix);
