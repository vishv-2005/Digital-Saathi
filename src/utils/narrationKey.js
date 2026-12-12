// Include the script in the filename fingerprint so edits cannot play an older recording.
export function narrationKey(text) {
  const script = text.trim().replace(/\s+/gu, ' ');
  let hash = 2166136261;
  for (let i = 0; i < script.length; i++) {
    hash = Math.imul(hash ^ script.charCodeAt(i), 16777619);
  }
  return (hash >>> 0).toString(36) + '-' + script.length.toString(36);
}
