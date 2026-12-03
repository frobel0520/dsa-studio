def quick_sort(nums: list[int]) -> list[int]:
    """Quick Sort（Lomuto partition）參考實作。"""
    result = list(nums)

    def partition(low: int, high: int) -> int:
        pivot = result[high]
        i = low - 1
        for j in range(low, high):
            if result[j] <= pivot:
                i += 1
                result[i], result[j] = result[j], result[i]
        result[i + 1], result[high] = result[high], result[i + 1]
        return i + 1

    def sort(low: int, high: int) -> None:
        if low >= high:
            return
        pivot_idx = partition(low, high)
        sort(low, pivot_idx - 1)
        sort(pivot_idx + 1, high)

    sort(0, len(result) - 1)
    return result
