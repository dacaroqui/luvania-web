"use client";

import Image from "next/image";
import { useEffect, useState, type FormEvent } from "react";

const filename = "bono-de-regalo-luvania.png";
const cover = "/images/eventos/regala-luvania.webp";
const logo = "/brand/luvania-logo.png";

async function makeCard(name: string, gift: string, branch: string, code: string) {
  async function load(src: string) {
    const picture = new window.Image();
    picture.src = src;
    await picture.decode();
    return picture;
  }

  const [background, brand] = await Promise.all([load(cover), load(logo)]);
  const canvas = document.createElement("canvas");
  canvas.width = 1200;
  canvas.height = 800;
  const art = canvas.getContext("2d");
  if (!art) throw new Error("No se pudo crear la tarjeta");

  art.drawImage(background, 0, 0, 1200, 800);
  const paper = art.createLinearGradient(125, 110, 1080, 700);
  paper.addColorStop(0, "#fffaf0");
  paper.addColorStop(1, "#f4d8c7");
  art.fillStyle = paper;
  art.beginPath();
  art.roundRect(145, 96, 910, 608, 28);
  art.fill();
  art.strokeStyle = "#c89275";
  art.lineWidth = 2;
  art.beginPath();
  art.roundRect(166, 117, 868, 566, 20);
  art.stroke();
  art.drawImage(brand, 490, 155, 220, 220 * brand.naturalHeight / brand.naturalWidth);

  art.textAlign = "center";
  art.fillStyle = "#793e2e";
  art.font = "600 26px sans-serif";
  art.fillText("TU REGALO DE NAVIDAD", 600, 303, 759);
  art.fillStyle = "#36201a";
  art.font = "66px Georgia";
  art.fillText(name, 600, 395, 780);
  art.strokeStyle = "#c89275";
  art.beginPath();
  art.moveTo(480, 426);
  art.lineTo(720, 426);
  art.stroke();
  art.font = "45px Georgia";
  art.fillText(gift, 600, 504, 760);
  art.fillStyle = "#703e31";
  art.font = "27px sans-serif";
  art.fillText(`Luvania · ${branch}`, 600, 567, 760);
  art.font = "22px sans-serif";
  art.fillText(`Bono ${code}`, 600, 626, 760);

  return new Promise<File>((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(new File([blob], filename, { type: "image/png" }));
      else reject(new Error("No se pudo preparar la descarga"));
    }, "image/png");
  });
}

export function GiftVoucherComposer({ gift, branch, code }: { gift: string; branch: string; code: string }) {
  const [name, setName] = useState("");
  const [card, setCard] = useState<{ file: File; url: string }>();
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const recipient = name.trim();
  useEffect(() => () => { if (card) URL.revokeObjectURL(card.url); }, [card]);

  async function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!recipient || busy) return;
    setBusy(true);
    setNotice("");
    try {
      const file = await makeCard(recipient, gift, branch, code);
      setCard({ file, url: URL.createObjectURL(file) });
    } catch {
      setNotice("No pudimos preparar la tarjeta. Intenta nuevamente.");
    } finally {
      setBusy(false);
    }
  }

  async function share() {
    if (!card) return;
    const files = [card.file];
    if (navigator.canShare?.({ files })) {
      try {
        await navigator.share({ files, title: "Tu regalo de Navidad · Luvania" });
      } catch (error) {
        if (!(error instanceof DOMException && error.name === "AbortError")) {
          setNotice("Descarga la tarjeta y adjúntala en WhatsApp.");
        }
      }
      return;
    }
    setNotice("Descarga la tarjeta y adjúntala en el chat de WhatsApp.");
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:py-12">
      <div className="gift-voucher-hero">
        <div className="gift-voucher-copy gift-voucher-compose">
          <h1 className="display">Personaliza tu regalo</h1>
          <form onSubmit={prepare}>
            <label htmlFor="gift-recipient">Nombre de quien recibe el regalo</label>
            <input id="gift-recipient" value={name} maxLength={55} required disabled={busy} autoComplete="off"
              onChange={(event) => { setName(event.target.value); setCard(undefined); setNotice(""); }} />
            <button className="commercial-event-cta" type="submit" disabled={busy || !recipient}>
              {busy ? "Preparando tarjeta…" : "Crear tarjeta"}
            </button>
          </form>
          {card && (
            <div className="gift-voucher-export">
              <a href={card.url} download={filename}>Descargar tarjeta</a>
              <button type="button" onClick={share}>Compartir tarjeta</button>
              <a href="https://wa.me/" target="_blank" rel="noopener noreferrer">Abrir WhatsApp</a>
            </div>
          )}
          {notice && <p className="mt-3" role="status">{notice}</p>}
        </div>
        <div className="gift-voucher-art gift-voucher-art-personal">
          <Image src={cover} alt="" fill priority sizes="(max-width: 767px) 90vw, 560px" />
          <div className="gift-voucher-card">
            <Image src={logo} alt="Luvania" width={600} height={247} />
            <span>Tu regalo de Navidad</span>
            <strong className="display">{recipient || "Para ti"}</strong>
            <span>{gift}</span>
            <small>{branch} · Bono {code}</small>
          </div>
        </div>
      </div>
    </main>
  );
}
