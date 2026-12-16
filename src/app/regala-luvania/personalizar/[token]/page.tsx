import { GiftVoucherComposer } from "@/components/gift-voucher-composer";
import { verifyVoucher } from "@/lib/gift-voucher";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Personaliza tu regalo | Luvania",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

export default async function PersonalizeVoucherPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const secret = process.env.LUVANIA_GIFT_SIGNING_SECRET;
  const voucher = secret && verifyVoucher(token, secret);
  if (!voucher) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-12">
        <h1 className="display text-4xl">Personaliza tu regalo</h1>
        <p className="mt-4">Pídele a tu sede el enlace de personalización que se entrega al confirmar el pago.</p>
        <Link className="commercial-event-back mt-4 inline-block" href="/regala-luvania">Ir a Regala Luvania</Link>
      </main>
    );
  }

  return <GiftVoucherComposer gift={voucher.gift} branch={voucher.branch} code={voucher.id} />;
}
