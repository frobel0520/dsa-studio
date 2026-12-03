#pragma once

#include <algorithm>
#include <utility>
#include <vector>

inline std::vector<std::vector<int>> build_adjacency_list(
    int num_nodes,
    const std::vector<std::pair<int, int>>& edges,
    bool directed = false
) {
    std::vector<std::vector<int>> adj(num_nodes);
    for (const auto& [u, v] : edges) {
        adj[u].push_back(v);
        if (!directed) {
            adj[v].push_back(u);
        }
    }
    for (auto& neighbors : adj) {
        std::sort(neighbors.begin(), neighbors.end());
    }
    return adj;
}

inline std::vector<int> dfs_traversal(
    int num_nodes,
    const std::vector<std::pair<int, int>>& edges,
    int start,
    bool directed = false
) {
    if (start < 0 || start >= num_nodes) {
        return {};
    }

    auto adj = build_adjacency_list(num_nodes, edges, directed);
    std::vector<bool> visited(num_nodes, false);
    std::vector<int> order;

    auto dfs = [&](auto&& self, int u) -> void {
        visited[u] = true;
        order.push_back(u);
        for (int v : adj[u]) {
            if (!visited[v]) {
                self(self, v);
            }
        }
    };

    dfs(dfs, start);
    return order;
}
