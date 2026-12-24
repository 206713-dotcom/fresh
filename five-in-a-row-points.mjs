export const SUBJECT = "five-in-a-row";

export const PUZZLES = Object.freeze([
  Object.freeze({id: "finish-the-row", answer: "H6", points: 5, title: "One more stone"}),
  Object.freeze({id: "climb-the-file", answer: "C7", points: 10, title: "Down the file"}),
  Object.freeze({id: "close-the-gate", answer: "H6", points: 15, title: "Close the gate"}),
  Object.freeze({id: "hold-the-file", answer: "E8", points: 20, title: "Hold the file"}),
  Object.freeze({id: "crossroads", answer: "E5", points: 30, title: "Two roads at once"}),
  Object.freeze({id: "four-corners", answer: "E5", points: 40, title: "Four open doors"}),
]);

export function validateAnswerPrefix(fragment) {
  if (typeof fragment !== "string") return null;
  let parameters;
  try {
    parameters = new URLSearchParams(fragment.startsWith("#") ? fragment.slice(1) : fragment);
  } catch {
    return null;
  }
  const entries = Array.from(parameters.entries());
  if (entries.length !== 1 || entries[0][0] !== "answers") return null;
  const answers = entries[0][1].split(",");
  if (answers.length < 1 || answers.length > PUZZLES.length) return null;
  for (let index = 0; index < answers.length; index += 1) {
    if (answers[index] !== PUZZLES[index].answer) return null;
  }
  return PUZZLES.slice(0, answers.length);
}

export async function processAnswerFragment(fragment, wallet) {
  const puzzles = validateAnswerPrefix(fragment);
  if (!puzzles) return {kind: "invalid"};

  const result = {earnedPoints: 0, alreadyPoints: 0, earnedCount: 0, alreadyCount: 0};
  if (!wallet || typeof wallet.earn !== "function" || typeof wallet.hasClaim !== "function") {
    return {kind: "unavailable", ...result, pendingPoints: puzzles.reduce((sum, puzzle) => sum + puzzle.points, 0), pendingCount: puzzles.length};
  }

  for (let index = 0; index < puzzles.length; index += 1) {
    const puzzle = puzzles[index];
    const claim = "puzzle:" + puzzle.id;
    let claimed;
    try {
      claimed = wallet.hasClaim(SUBJECT, claim);
    } catch {
      claimed = false;
    }
    if (claimed) {
      result.alreadyPoints += puzzle.points;
      result.alreadyCount += 1;
      continue;
    }

    let earned = false;
    try {
      earned = await wallet.earn(SUBJECT, puzzle.points, "Five in a Row · " + puzzle.title, claim);
    } catch {
      earned = false;
    }
    if (earned) {
      result.earnedPoints += puzzle.points;
      result.earnedCount += 1;
      continue;
    }

    let claimedAfterAttempt = false;
    try {
      claimedAfterAttempt = wallet.hasClaim(SUBJECT, claim);
    } catch {
      claimedAfterAttempt = false;
    }
    if (claimedAfterAttempt) {
      result.alreadyPoints += puzzle.points;
      result.alreadyCount += 1;
      continue;
    }

    return {
      kind: "unavailable",
      ...result,
      pendingPoints: puzzles.slice(index).reduce((sum, remaining) => sum + remaining.points, 0),
      pendingCount: puzzles.length - index,
    };
  }
  return {kind: result.earnedCount ? "credited" : "already", ...result, pendingPoints: 0, pendingCount: 0};
}

function returnToPuzzles() {
  if (location.hostname === "localhost" || location.hostname === "127.0.0.1") {
    return "/five-in-a-row/puzzles/";
  }
  return "https://junyi-chai.github.io/fresh-extracurricular/five-in-a-row/puzzles/";
}

function showPuzzleList(puzzles) {
  const list = document.querySelector("[data-receipt-puzzles]");
  if (!list) return;
  list.replaceChildren(...puzzles.map(puzzle => {
    const item = document.createElement("li");
    const title = document.createElement("span");
    title.textContent = puzzle.title;
    const reward = document.createElement("span");
    reward.textContent = "+" + puzzle.points + " GIS Points";
    item.append(title, reward);
    return item;
  }));
  list.hidden = false;
}

function describeOutcome(outcome) {
  const earned = outcome.earnedPoints;
  const already = outcome.alreadyPoints;
  if (outcome.kind === "credited") {
    const parts = ["You earned " + earned.toLocaleString() + " GIS Points for " + outcome.earnedCount + " puzzle" + (outcome.earnedCount === 1 ? "" : "s") + "."];
    if (already) parts.push(already.toLocaleString() + " points for earlier puzzles were already in this wallet.");
    return parts.join(" ");
  }
  if (outcome.kind === "already") {
    const count = outcome.alreadyCount;
    return (count === 1 ? "This puzzle reward was" : "These " + count + " puzzle rewards were") + " already added to this browser’s GIS Points wallet. No additional points were added.";
  }
  if (earned || already) {
    const parts = [];
    if (earned) parts.push("You earned " + earned.toLocaleString() + " GIS Points.");
    if (already) parts.push(already.toLocaleString() + " points for earlier puzzles were already in this wallet.");
    parts.push("We couldn’t save the remaining reward yet. Retry to finish, and saved rewards will not be duplicated.");
    return parts.join(" ");
  }
  return "The Fresh GIS Points wallet isn’t available yet, so no reward was confirmed. Retry to save these puzzle rewards.";
}

async function startReceipt() {
  const status = document.querySelector("[data-receipt-status]");
  const retry = document.querySelector("[data-receipt-retry]");
  const back = document.querySelector("[data-receipt-back]");
  const fragment = location.search ? "" : location.hash;
  const puzzles = validateAnswerPrefix(fragment);
  if (back) back.href = returnToPuzzles();
  if (!status) return;
  if (!puzzles) {
    status.textContent = "This reward link doesn’t contain a valid completed puzzle sequence. No points were added. Return to the puzzles and open the reward page from a solved level.";
    return;
  }

  showPuzzleList(puzzles);
  const run = async () => {
    if (retry) {
      retry.hidden = true;
      retry.disabled = true;
    }
    status.textContent = "Checking the puzzle results and this browser’s wallet…";
    const outcome = await processAnswerFragment(location.search ? "" : location.hash, window.FreshPoints);
    status.textContent = describeOutcome(outcome);
    if (retry) {
      retry.disabled = false;
      retry.hidden = outcome.kind !== "unavailable";
    }
  };
  if (retry) retry.addEventListener("click", run);
  await run();
}

if (typeof window !== "undefined" && typeof document !== "undefined") {
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", startReceipt, {once: true});
  else void startReceipt();
}
