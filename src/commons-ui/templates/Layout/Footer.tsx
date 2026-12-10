import Link from "next/link";

const HEADING = "mb-3 text-[0.65rem] tracking-wider text-white/50 uppercase";
const LINK = "rounded-sm underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-white outline-none";

export function Footer() {
  return (
    <footer className="bg-footer px-4 py-10 text-xs font-semibold text-white sm:px-8">
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className={HEADING}>Union Bakery</p>
          <ul className="grid gap-2 uppercase">
            <li><Link className={LINK} href="/shop">Shop</Link></li>
            <li><Link className={LINK} href="/#group-order">Group order</Link></li>
            <li>FAQ</li>
          </ul>
        </div>
        <div>
          <p className={HEADING}>Get in touch</p>
          <ul className="grid gap-2">
            <li>WA. <a className={LINK} href="tel:+6288211573980">(+62)882 1157 3980</a></li>
            <li>E. <a className={LINK} href="mailto:bakery@unionjkt.com">BAKERY@UNIONJKT.COM</a></li>
          </ul>
        </div>
        <div>
          <p className={HEADING}>Connect with us</p>
          <ul className="grid gap-2">
            <li>@UNIONJKT</li>
            <li>@UNION.SBY</li>
            <li>WhatsApp</li>
          </ul>
        </div>
        <div>
          <p className={HEADING}>Links</p>
          <ul className="grid gap-2 uppercase">
            <li>Terms of service</li>
            <li>Privacy policy</li>
          </ul>
        </div>
      </div>
      <p className="mt-10 border-t border-white/10 pt-5 text-[0.65rem] font-normal text-white/50">
        © 2024 The Union Group. All rights reserved. Site by Antikode.
      </p>
    </footer>
  );
}
