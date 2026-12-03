#pragma once

#include <utility>
#include <vector>

namespace dsa_detail {

inline int partition(std::vector<int>& nums, int low, int high) {
    int pivot = nums[high];
    int i = low - 1;
    for (int j = low; j < high; ++j) {
        if (nums[j] <= pivot) {
            ++i;
            std::swap(nums[i], nums[j]);
        }
    }
    std::swap(nums[i + 1], nums[high]);
    return i + 1;
}

inline void quick_sort_range(std::vector<int>& nums, int low, int high) {
    if (low >= high) {
        return;
    }
    int pivot_idx = partition(nums, low, high);
    quick_sort_range(nums, low, pivot_idx - 1);
    quick_sort_range(nums, pivot_idx + 1, high);
}

}  // namespace dsa_detail

inline std::vector<int> quick_sort(std::vector<int> nums) {
    if (!nums.empty()) {
        dsa_detail::quick_sort_range(nums, 0, static_cast<int>(nums.size()) - 1);
    }
    return nums;
}
