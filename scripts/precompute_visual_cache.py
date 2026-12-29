#!/usr/bin/env python3
"""Precompute 4D visual signatures keyed by relative preview path for remote-media mode."""

from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))

from agentfiguregallery.evolution import extract_visual_signature


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", type=Path, default=ROOT, help="Repository root containing data/reference_candidate_index.json.")
    parser.add_argument("--out", type=Path, default=None, help="Output cache JSON path (default: <root>/data/visual_features_cache.json).")
    args = parser.parse_args()

    root = args.root.resolve()
    out_path = (args.out or (root / "data" / "visual_features_cache.json")).resolve()
    index_path = root / "data" / "reference_candidate_index.json"
    if not index_path.exists():
        raise SystemExit(f"Index not found: {index_path}")

    index_data = json.loads(index_path.read_text(encoding="utf-8"))
    candidates = index_data.get("candidates", [])

    result: dict[str, dict[str, float]] = {}
    missing = 0
    for item in candidates:
        raw = item.get("preview_path_rel") or item.get("preview_path")
        if not raw:
            continue
        rel_key = str(raw).replace("\\", "/").lstrip("/")
        if rel_key in result:
            continue
        sig = extract_visual_signature(root, {"preview_path": rel_key}, cache={})
        if sig is not None:
            result[rel_key] = sig
        else:
            missing += 1

    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_text(json.dumps(result, separators=(",", ":"), ensure_ascii=True), encoding="utf-8")
    print(f"Precomputed {len(result)} visual signatures ({missing} missing) -> {out_path}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
