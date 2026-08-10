import Logo from "@/components/Logo";

export default function Footer() {
  return (
    <footer className="bg-ink py-12 text-sm text-white/65">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:grid-cols-2 lg:grid-cols-4 lg:px-6">
        <div className="sm:col-span-2 lg:col-span-1">
          <a href="#top" className="inline-flex items-center gap-2.5 cursor-pointer">
            <Logo className="h-8 w-8" variant="dark" />
            <span className="font-display text-lg font-semibold tracking-tight text-white">
              FlowLaunch
            </span>
          </a>
          <p className="mt-3 max-w-xs leading-relaxed">
            AI funnel studio for creators and SaaS teams who need conversion-ready
            pages without a design bottleneck.
          </p>
        </div>

        <div>
          <p className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-white/40">
            Product
          </p>
          <ul className="mt-3 space-y-2">
            <li>
              <a href="#product" className="cursor-pointer transition-colors hover:text-white">
                Capabilities
              </a>
            </li>
            <li>
              <a href="#pricing" className="cursor-pointer transition-colors hover:text-white">
                Pricing
              </a>
            </li>
            <li>
              <a href="#faq" className="cursor-pointer transition-colors hover:text-white">
                FAQ
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-white/40">
            Company
          </p>
          <ul className="mt-3 space-y-2">
            <li>
              <a href="#customers" className="cursor-pointer transition-colors hover:text-white">
                Customers
              </a>
            </li>
            <li>
              <a
                href="mailto:hello@flowlaunch.com"
                className="cursor-pointer transition-colors hover:text-white"
              >
                Contact
              </a>
            </li>
            <li>
              <a
                href="mailto:press@flowlaunch.com"
                className="cursor-pointer transition-colors hover:text-white"
              >
                Press
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-white/40">
            Legal
          </p>
          <ul className="mt-3 space-y-2">
            <li>
              <span className="text-white/45">Privacy</span>
            </li>
            <li>
              <span className="text-white/45">Terms</span>
            </li>
            <li>
              <span className="text-white/45">Security</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-6xl flex-col gap-2 border-t border-white/10 px-4 pt-6 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between lg:px-6">
        <p>© {new Date().getFullYear()} FlowLaunch, Inc. All rights reserved.</p>
        <p>Built for founders who ship weekly.</p>
      </div>
    </footer>
  );
}
