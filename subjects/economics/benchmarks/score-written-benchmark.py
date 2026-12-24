"""Score candidate predictions against the two recorded EcBiz written sets."""

import argparse
import json
from pathlib import Path


def read_json(path):
    return json.loads(path.read_text(encoding="utf-8"))


def load_cases(directory):
    sets = {"original": [], "transfer": []}
    for group in read_json(directory / "2027-marker-baseline.json"):
        question = group["question"]
        for index, (reference, _, answer) in enumerate(group["attempts"]):
            sets["original"].append({
                "id": f"{question['id']}:{index}",
                "maximum": question["marks"],
                "reference": reference,
                "answer": answer,
                "question": question["prompt"],
                "context": question.get("case", question.get("context", "")),
                "scheme": question["scheme"],
                "note": question.get("note", ""),
            })

    bank = {}
    for line in (directory.parent / "exam-practice.js").read_text(encoding="utf-8").splitlines():
        line = line.strip().rstrip(",")
        if not line.startswith("{"):
            continue
        try:
            question = json.loads(line)
        except json.JSONDecodeError:
            continue
        if "id" in question:
            bank[question["id"]] = question

    for question_id, attempts in read_json(directory / "2027-written-transfer-cases.json").items():
        if question_id not in bank:
            raise ValueError(f"Question {question_id} is missing from the Economics exam practice bank")
        question = bank[question_id]
        for index, (reference, answer) in enumerate(attempts):
            sets["transfer"].append({
                "id": f"{question_id}:{index}",
                "maximum": question["marks"],
                "reference": reference,
                "answer": answer,
                "question": question["q"],
                "context": question.get("case", ""),
                "scheme": question["scheme"],
                "note": question.get("note", ""),
            })
    return sets


def score(sets, predictions):
    known = {case["id"] for cases in sets.values() for case in cases}
    if extra := predictions.keys() - known:
        raise ValueError(f"Unknown case IDs: {', '.join(sorted(extra))}")

    summary = {}
    for name, cases in sets.items():
        by_type = {}
        for case in cases:
            maximum = case["maximum"]
            result = by_type.setdefault(maximum, {"exact": 0, "total": 0, "missingOrInvalid": 0})
            result["total"] += 1
            prediction = predictions.get(case["id"])
            if type(prediction) is not int or not 0 <= prediction <= maximum:
                result["missingOrInvalid"] += 1
            elif prediction == case["reference"]:
                result["exact"] += 1
        if set(by_type) != {2, 4, 6, 8}:
            raise ValueError(f"{name} must cover each of the 2-, 4-, 6-, and 8-mark types")
        for result in by_type.values():
            result["atLeast95Percent"] = 100 * result["exact"] >= 95 * result["total"]
        summary[name] = by_type
    passed = all(result["atLeast95Percent"] for types in summary.values() for result in types.values())
    return {"passesRecordedSets": passed, "sets": summary}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--fixtures", type=Path, default=Path(__file__).parent)
    group = parser.add_mutually_exclusive_group(required=True)
    group.add_argument("--manifest", action="store_true", help="Print cases with reference marks omitted")
    group.add_argument("--predictions", type=Path, help="JSON object mapping case IDs to predicted whole marks")
    args = parser.parse_args()
    sets = load_cases(args.fixtures)
    if args.manifest:
        export = {name: [{key: value for key, value in case.items() if key != "reference"} for case in cases]
                  for name, cases in sets.items()}
        print(json.dumps(export, indent=2, ensure_ascii=False))
        return 0
    predictions = read_json(args.predictions)
    if not isinstance(predictions, dict):
        raise ValueError("Predictions must be a JSON object mapping candidate case IDs to marks")
    report = score(sets, predictions)
    print(json.dumps(report, indent=2))
    return 0 if report["passesRecordedSets"] else 1


if __name__ == "__main__":
    raise SystemExit(main())
