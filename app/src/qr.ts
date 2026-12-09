// QR code de la carte de connexion, avec la bibliothèque du jeu (js/vendor/qrcodegen.js, relue, empreinte vérifiée par
// les tests du jeu), chargée comme un script du site.
import { script } from "./catalog";

/** La partie de qrcodegen dont on se sert. */
export interface QrLib {
  QrCode: {
    encodeText(text: string, ecl: unknown): { size: number; getModule(x: number, y: number): boolean };
    Ecc: { MEDIUM: unknown };
  };
}

declare global {
  interface Window {
    qrcodegen?: QrLib;
  }
}

/** Le dessin d'un QR code : un carré de `size` cases (marge comprise), les cases noires en un seul chemin SVG. */
export interface QrDrawing {
  size: number;
  path: string;
}

/** Le QR code d'un texte, avec 4 cases de marge. Correction moyenne : une carte imprimée s'abîme. */
export function qrDrawing(lib: QrLib, text: string): QrDrawing {
  const qr = lib.QrCode.encodeText(text, lib.QrCode.Ecc.MEDIUM);
  const border = 4;
  let path = "";
  for (let y = 0; y < qr.size; y++) {
    for (let x = 0; x < qr.size; x++) if (qr.getModule(x, y)) path += "M" + (x + border) + "," + (y + border) + "h1v1h-1z";
  }
  return { size: qr.size + border * 2, path };
}

let loading: Promise<QrLib | null> | null = null;
/** La bibliothèque, chargée une fois ; null si le fichier manque. */
export function loadQr(): Promise<QrLib | null> {
  loading ??= script("/js/vendor/qrcodegen.js").then(() => window.qrcodegen ?? null, () => null);
  return loading;
}
