#include "test_framework.hpp"

#ifdef DSA_USE_SOLUTION
#include "solution.hpp"
#else
#include "reference.hpp"
#endif

int main() {
    dsa_test::expect_adj_eq(
        build_adjacency_list(4, {{0, 2}, {0, 1}}, false),
        {{1, 2}, {0}, {0}, {}},
        "build_undirected_and_isolated"
    );

    dsa_test::expect_adj_eq(
        build_adjacency_list(3, {{0, 1}, {1, 2}}, true),
        {{1}, {2}, {}},
        "build_directed"
    );

    dsa_test::expect_vec_eq(
        dfs_traversal(6, {{0, 1}, {0, 2}, {1, 3}, {1, 4}, {2, 5}, {4, 5}}, 0, false),
        {0, 1, 3, 4, 5, 2},
        "dfs_undirected_with_cycle"
    );

    dsa_test::expect_vec_eq(
        dfs_traversal(4, {{0, 1}, {1, 2}, {2, 0}}, 1, true),
        {1, 2, 0},
        "dfs_directed_cycle"
    );

    dsa_test::expect_vec_eq(
        dfs_traversal(3, {{0, 1}}, 5, false),
        {},
        "dfs_invalid_start"
    );

    return dsa_test::summary("graph-dfs (C++)");
}
