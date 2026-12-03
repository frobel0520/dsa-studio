#pragma once

#include <iostream>
#include <sstream>
#include <string>
#include <vector>

namespace dsa_test {

inline int failures = 0;
inline int checks = 0;

template <typename T>
std::string to_string_vec(const std::vector<T>& v) {
    std::ostringstream oss;
    oss << "[";
    for (size_t i = 0; i < v.size(); ++i) {
        if (i > 0) oss << ", ";
        oss << v[i];
    }
    oss << "]";
    return oss.str();
}

template <typename T>
void expect_vec_eq(
    const std::vector<T>& actual,
    const std::vector<T>& expected,
    const char* case_name
) {
    ++checks;
    if (actual != expected) {
        ++failures;
        std::cerr << "[FAIL] " << case_name
                  << "\n  expected: " << to_string_vec(expected)
                  << "\n  actual:   " << to_string_vec(actual) << "\n";
    }
}

inline void expect_adj_eq(
    const std::vector<std::vector<int>>& actual,
    const std::vector<std::vector<int>>& expected,
    const char* case_name
) {
    ++checks;
    if (actual != expected) {
        ++failures;
        std::cerr << "[FAIL] " << case_name << " (adjacency list mismatch)\n";
    }
}

inline int summary(const char* suite_name) {
    if (failures == 0) {
        std::cout << "[PASS] " << suite_name << " (" << checks << " checks)\n";
        return 0;
    }
    std::cerr << "[ERROR] " << suite_name << ": " << failures << " / " << checks
              << " checks failed\n";
    return 1;
}

}  // namespace dsa_test
