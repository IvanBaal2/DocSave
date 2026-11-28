/**
 * Display preferences (language) and a start-up hint about the vault. They are
 * NOT secret and are
 * needed before the vault is unlocked (lock screen, setup), so they live in a
 * small JSON file in the app's private storage, read synchronously at start-up.
 * Nothing about documents is ever written here.
 */
import { File, Paths } from 'expo-file-system';

/**
 * Non-secret summary of the vault, used only to show the right first screen
 * instantly (no keys, no documents). The real values are always read from the
 * secure key store right after, and unlocking never relies on this.
 */
export type VaultHint = { vaultId: string; unlockMode: 'pin' | 'pin_or_bio' | 'pin_and_bio'; pinLength: number; bioBinding?: 'hardware' | 'device-check' };
export type Prefs = { language?: string; vault?: VaultHint };

let cache: Prefs | null = null;

function file(): File | null {
  try {
    return new File(Paths.document, 'docsave-prefs.json');
  } catch {
    return null;
  }
}

export function readPrefs(): Prefs {
  if (cache) return cache;
  cache = {};
  try {
    const f = file();
    if (f?.exists) {
      const parsed = JSON.parse(f.textSync());
      if (parsed && typeof parsed === 'object') cache = parsed as Prefs;
    }
  } catch {
    cache = {};
  }
  return cache;
}

export function writePrefs(patch: Partial<Prefs>): void {
  cache = { ...readPrefs(), ...patch };
  try {
    const f = file();
    if (!f) return;
    if (!f.exists) f.create();
    f.writeSync(JSON.stringify(cache));
  } catch {
    // preference simply not persisted
  }
}
