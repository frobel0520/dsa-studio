import importlib.util
import os
import unittest
from pathlib import Path


def load_module():
    mode = os.environ.get("DSA_MODE", "reference")
    target = Path(__file__).parent / f"{mode}.py"
    spec = importlib.util.spec_from_file_location("dsa_graph_dfs", target)
    module = importlib.util.module_from_spec(spec)
    assert spec.loader is not None
    spec.loader.exec_module(module)
    return module


class TestGraphDfs(unittest.TestCase):
    def setUp(self):
        self.mod = load_module()

    def test_build_undirected_and_isolated_node(self):
        adj = self.mod.build_adjacency_list(4, [(0, 2), (0, 1)], directed=False)
        self.assertEqual(adj, [[1, 2], [0], [0], []])

    def test_build_directed(self):
        adj = self.mod.build_adjacency_list(3, [(0, 1), (1, 2)], directed=True)
        self.assertEqual(adj, [[1], [2], []])

    def test_dfs_with_cycle(self):
        edges = [(0, 1), (0, 2), (1, 3), (1, 4), (2, 5), (4, 5)]
        self.assertEqual(self.mod.dfs_traversal(6, edges, start=0), [0, 1, 3, 4, 5, 2])

    def test_dfs_directed_and_invalid_start(self):
        edges = [(0, 1), (1, 2), (2, 0)]
        self.assertEqual(
            self.mod.dfs_traversal(4, edges, start=1, directed=True), [1, 2, 0]
        )
        self.assertEqual(self.mod.dfs_traversal(3, edges, start=5), [])


if __name__ == "__main__":
    unittest.main()
