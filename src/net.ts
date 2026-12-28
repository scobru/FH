// Network side of the FreeNames lookup (rules in names.ts).
import { hexToBytes } from "@noble/hashes/utils.js";
import zoneWasm from "./fn-zone.wasm?url";
import registryWasm from "./fn-registry.wasm?url";
import { contract, getJson } from "./store";
import { FREENAMES_PATH, REGISTRY_ADMIN, isKey, parseName, resolveOwner, type RegState, type Zone } from "./names";

const enc = new TextEncoder();
const withApp = (keyHex: string) => new Uint8Array([...hexToBytes(keyHex), ...enc.encode(FREENAMES_PATH)]);

/** The contract key a FreeNames name points to, or null (unknown name, unset sub-name, or the network did not answer). */
export async function resolveName(input: string): Promise<string | null> {
  const p = parseName(input);
  if (!p) return null;
  let owner: string | null = p.first;
  if (!isKey(p.first)) {
    const reg = await getJson<RegState>(await contract(registryWasm, withApp(REGISTRY_ADMIN)));
    owner = reg && resolveOwner(reg, p.first);
  }
  if (!owner) return null;
  const zone = await getJson<Zone>(await contract(zoneWasm, withApp(owner)));
  return zone?.records[p.sub]?.target || null;
}
