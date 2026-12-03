#pragma once

#include <utility>
#include <vector>

// 請在此手寫建圖（鄰接表），每個節點的鄰居由小到大排序。
inline std::vector<std::vector<int>> build_adjacency_list(
    int num_nodes,
    const std::vector<std::pair<int, int>>& edges,
    bool directed = false
) {
    (void)num_nodes;
    (void)edges;
    (void)directed;
    return {};
}

// 請在此手寫從 start 出發的 DFS，回傳走訪順序。
inline std::vector<int> dfs_traversal(
    int num_nodes,
    const std::vector<std::pair<int, int>>& edges,
    int start,
    bool directed = false
) {
    (void)num_nodes;
    (void)edges;
    (void)start;
    (void)directed;
    return {};
}
