#include "test_framework.hpp"

#ifdef DSA_USE_SOLUTION
#include "solution.hpp"
#else
#include "reference.hpp"
#endif

int main() {
    dsa_test::expect_vec_eq(quick_sort({}), {}, "empty");
    dsa_test::expect_vec_eq(quick_sort({7}), {7}, "single");
    dsa_test::expect_vec_eq(
        quick_sort({38, -5, 12, 45, 0, 7, -12, 29}),
        {-12, -5, 0, 7, 12, 29, 38, 45},
        "unsorted_and_negatives"
    );
    dsa_test::expect_vec_eq(
        quick_sort({5, 5, 3, 2, 1, 3}),
        {1, 2, 3, 3, 5, 5},
        "duplicates"
    );
    dsa_test::expect_vec_eq(
        quick_sort({9, 7, 5, 3, 1}),
        {1, 3, 5, 7, 9},
        "reverse_sorted"
    );
    return dsa_test::summary("quick-sort (C++)");
}
