import type { Metadata } from "next";
import Image from "next/image";
import styles from "./thanks.module.css";

export const metadata: Metadata = {
  title: "Gracias por elegir Luvania",
  robots: { index: false, follow: false },
};

export default async function ThanksPage({ searchParams }: {
  searchParams: Promise<{ regalo?: string; confirmada?: string }>;
}) {
  const { regalo, confirmada } = await searchParams;
  const reward = regalo === "1";
  const confirmed = confirmada === "1";
  const video = process.env.LUVANIA_THANKS_VIDEO_URL || "/videos/experiencia-luvania.mp4";
  return (
    <main className={styles.page}>
      <div className={video ? `${styles.content} ${styles.withVideo}` : styles.content}>
        <div className={styles.copy}>
          <Image src="/brand/luvania-logo.png" alt="Luvania" width={600} height={247} className={styles.logo} />
          <h1 className="display">Gracias por elegir Luvania</h1>
          <p>{confirmed ? "Tu cita quedó registrada. Nos vemos en Luvania." : "Envía el mensaje de WhatsApp para que tu sede confirme la cita."}</p>
          <ul className={styles.steps}>
            <li><strong>Llega 15 minutos antes</strong><span>Así podrás disfrutar la experiencia con calma.</span></li>
            {reward && <li><strong>Reclama tu Glow facial de regalo</strong><span>Te esperamos en la sede para disfrutarlo el día de tu cita.</span></li>}
          </ul>
          <p className={styles.sendoff}>¡Te esperamos!</p>
        </div>
        {video && (
          <div className={styles.media}>
            <video aria-label="Video de bienvenida de Luvania" controls playsInline preload="metadata" src={video} />
          </div>
        )}
      </div>
    </main>
  );
}
