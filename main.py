#!/usr/bin/env python3
"""Last Words at 1 Percent - entry program (deterministic, stdlib only).

Writes one line to /output/entry.txt: the phone's own last words as its
battery hits 1%. The joke: a dying phone spends its final breath on a
petty grudge - its owner charged it to 100% exactly once, years ago,
and has never stopped talking about it.
"""

import os

LINE = "1%. You charged me to 100% once, in 2023, and you never stopped bragging about it."

OUTPUT_PATH = "/output/entry.txt"


def main() -> None:
    os.makedirs(os.path.dirname(OUTPUT_PATH), exist_ok=True)
    with open(OUTPUT_PATH, "w", encoding="utf-8") as f:
        f.write(LINE)


if __name__ == "__main__":
    main()
