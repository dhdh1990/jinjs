"""Summarize a report from standard input."""
import argparse
import sys

from openai import OpenAI


def summarize(client, report):
    return client.responses.create(
        model="gpt-4.1-mini",
        instructions="日報の内容を日本語で簡潔に要約してください。",
        input=report,
    ).output_text


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--send", action="store_true", help="OpenAI に送信する")
    args = parser.parse_args()
    report = sys.stdin.read().strip()
    if not report:
        parser.error("日報を標準入力に渡してください")
    print(summarize(OpenAI(), report) if args.send else "送信前の確認（未送信）\n" + report)
