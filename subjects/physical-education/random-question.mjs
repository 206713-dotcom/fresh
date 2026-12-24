// Draw uniformly from the pool, excluding the current question when possible.
export function randomQuestionIndex(length, current = -1, random = Math.random) {
  if (length <= 1) return 0;
  const excludeCurrent = current >= 0 && current < length;
  const index = Math.floor(random() * (length - Number(excludeCurrent)));
  return excludeCurrent && index >= current ? index + 1 : index;
}
