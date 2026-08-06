// Phase A: fixed to the one fully-seeded mock studio. Phase B swaps this to
// resolve the signed-in user's own studio from Appwrite — callers don't change.
export function useCurrentStudio(): string {
  return 'fish-planner';
}
