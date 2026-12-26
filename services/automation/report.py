"""Export a checklist as CSV. Use --test to verify the UI in a new browser."""
import argparse
import csv
import shutil
import sys

from playwright.sync_api import expect, sync_playwright


def export(test):
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(executable_path=shutil.which("chromium"))
        page = browser.new_page()
        page.goto("http://localhost:3000/")
        checks = page.get_by_role("checkbox")
        expect(checks).to_have_count(3)
        if test:
            checks.first.check()
            expect(page.get_by_text("1 / 3 完了")).to_be_visible()
            checks.first.uncheck()
            expect(page.get_by_text("0 / 3 完了")).to_be_visible()
        writer = csv.writer(sys.stdout)
        writer.writerow(["業務", "完了"])
        for label in page.locator("label").all():
            writer.writerow([label.inner_text(), label.get_by_role("checkbox").is_checked()])
        browser.close()


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--test", action="store_true")
    export(parser.parse_args().test)
