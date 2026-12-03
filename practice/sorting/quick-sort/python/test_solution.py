import importlib.util
import os
import unittest
from pathlib import Path


def load_impl():
    mode = os.environ.get("DSA_MODE", "reference")
    target = Path(__file__).parent / f"{mode}.py"
    spec = importlib.util.spec_from_file_location("dsa_quick_sort", target)
    module = importlib.util.module_from_spec(spec)
    assert spec.loader is not None
    spec.loader.exec_module(module)
    return module.quick_sort


class TestQuickSort(unittest.TestCase):
    def setUp(self):
        self.quick_sort = load_impl()

    def test_empty_and_single(self):
        self.assertEqual(self.quick_sort([]), [])
        self.assertEqual(self.quick_sort([7]), [7])

    def test_unsorted_and_negatives(self):
        data = [38, -5, 12, 45, 0, 7, -12, 29]
        original = list(data)
        self.assertEqual(self.quick_sort(data), [-12, -5, 0, 7, 12, 29, 38, 45])
        self.assertEqual(data, original)

    def test_duplicates_and_reverse(self):
        self.assertEqual(self.quick_sort([5, 5, 3, 2, 1, 3]), [1, 2, 3, 3, 5, 5])
        self.assertEqual(self.quick_sort([9, 7, 5, 3, 1]), [1, 3, 5, 7, 9])


if __name__ == "__main__":
    unittest.main()
