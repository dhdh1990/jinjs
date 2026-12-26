import unittest
from unittest.mock import Mock

from services.ai.summary import summarize


class SummaryTest(unittest.TestCase):
    def test_report(self):
        client = Mock()
        client.responses.create.return_value.output_text = "発送済み"
        self.assertEqual(summarize(client, "商品を発送しました"), "発送済み")
        self.assertEqual(client.responses.create.call_args.kwargs["input"], "商品を発送しました")
