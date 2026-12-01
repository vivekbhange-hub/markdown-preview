// Share links carry the whole document in the URL fragment (#md=…), deflated and base64url-encoded.
// Browsers never send the fragment to the server, so a shared document is never uploaded either.
import { deflateSync, inflateSync, strToU8, strFromU8 } from 'fflate';

const toB64url = (u8) => {
  let s = '';
  for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode(...u8.subarray(i, i + 0x8000));
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
};
const fromB64url = (s) => {
  const b = atob(s.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((s.length + 3) % 4));
  const u8 = new Uint8Array(b.length);
  for (let i = 0; i < b.length; i++) u8[i] = b.charCodeAt(i);
  return u8;
};

export function encode(markdown) {
  return toB64url(deflateSync(strToU8(markdown), { level: 9 }));
}

export function decode(fragment) {
  const m = String(fragment).match(/(?:^#?|&)md=([A-Za-z0-9_-]+)/);
  if (!m) return null;
  try { return strFromU8(inflateSync(fromB64url(m[1]))); } catch { return null; }
}

/** Some chat apps and browsers cut very long links; warn above this length. */
export const LONG_LINK = 8000;
