
import {
  AlertTriangle,
  MessageCircle,
  Globe,
  ShieldCheck,
  Check,
  ArrowUpRight,
  Clock,
  RefreshCw,
  Headphones,
  Zap,
} from "lucide-react";

export default function SubscriptionExpired() {
  const whatsapp = "https://wa.me/254793878019";
  const message = encodeURIComponent(
    ", ."
  );

  const features = [
    "Website hosting",
    "Routine maintenance",
    "Security checks",
    "Technical support",
  ];

  return (
    <main className="fixed inset-0 z-[9999] overflow-y-auto bg-[#09090D] text-white">

      {/* Background decoration */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-40 -top-40 h-[450px] w-[450px] rounded-full bg-[#EC1676]/10 blur-[120px]" />
        <div className="absolute -bottom-40 -right-40 h-[450px] w-[450px] rounded-full bg-purple-600/10 blur-[120px]" />
        <div className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              "radial-gradient(#ffffff 1px, transparent 1px)",
            backgroundSize: "25px 25px",
          }}
        />
      </div>

      <div className="relative flex min-h-screen items-center justify-center px-4 py-5 sm:px-7">

        <div className="w-full max-w-5xl overflow-hidden rounded-2xl border border-white/10 bg-[#141319] shadow-2xl">

          <div className="h-1 w-full bg-gradient-to-r from-[#EC1676] via-pink-300 to-[#EC1676]" />

          <div className="p-5 sm:p-8 lg:p-10">

            {/* Header */}
            <header className="flex items-center justify-between border-b border-white/10 pb-5">
              <div>
                <h2 className="text-2xl font-black tracking-[0.18em]">
                  WINCATE
                </h2>
                <p className="mt-0.5 text-[9px] font-bold tracking-[0.4em] text-[#EC1676]">
                  TOURS & TRAVELS
                </p>
              </div>

              <div className="flex items-center gap-2 rounded-full border border-red-500/20 bg-red-500/[0.07] px-3 py-2">
                <span className="h-2 w-2 animate-pulse rounded-full bg-red-500" />
                <span className="text-[9px] font-bold uppercase tracking-wider text-red-300">
                  Service suspended
                </span>
              </div>
            </header>

            {/* Main split layout */}
            <section className="grid items-center gap-8 py-8 md:grid-cols-[1fr_0.9fr] lg:gap-12 lg:py-9">

              {/* Left side */}
              <div>

                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-[#EC1676]/25 bg-[#EC1676]/10">
                  <AlertTriangle className="h-6 w-6 text-[#EC1676]" />
                </div>

                <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#EC1676]">
                  Important website notice
                </p>

                <h1 className="mt-3 text-4xl font-black leading-[1.1] tracking-tight sm:text-5xl">
                  Website
                  <span className="block text-[#EC1676]">
                    Temporarily
                  </span>
                  Suspended<span className="text-[#EC1676]">.</span>
                </h1>

                <p className="mt-5 max-w-md text-sm leading-7 text-gray-400">
                  The complimentary hosting and maintenance period for
                  <span className="font-bold text-white"> Wincate Tours & Travels </span>
                  has expired. Renew your subscription to arrange restoration
                  and get your website back online.
                </p>

                {/* Compact status cards */}
                <div className="mt-7 grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-white/10 bg-white/[0.035] p-3">
                    <div className="flex items-center gap-2 text-red-400">
                      <Clock size={15} />
                      <span className="text-[9px] font-bold uppercase tracking-wider">
                        Website status
                      </span>
                    </div>
                    <p className="mt-2 text-sm font-bold text-white">
                      Suspended
                    </p>
                  </div>

                  <div className="rounded-xl border border-white/10 bg-white/[0.035] p-3">
                    <div className="flex items-center gap-2 text-[#EC1676]">
                      <RefreshCw size={15} />
                      <span className="text-[9px] font-bold uppercase tracking-wider">
                        Restoration
                      </span>
                    </div>
                    <p className="mt-2 text-sm font-bold text-white">
                      Upon renewal
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex items-center gap-3">
                  <div className="flex -space-x-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#141319] bg-[#EC1676]/20">
                      <ShieldCheck size={15} className="text-[#EC1676]" />
                    </div>
                    <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#141319] bg-white/10">
                      <Headphones size={15} className="text-gray-300" />
                    </div>
                  </div>
                  <p className="text-[10px] text-gray-500">
                    Website restoration assistance available.
                  </p>
                </div>
              </div>

              {/* Right side: subscription card */}
              <div className="relative">

                <div className="absolute -inset-2 rounded-2xl bg-[#EC1676]/10 blur-xl" />

                <div className="relative overflow-hidden rounded-2xl border border-[#EC1676]/40 bg-[#1B1720]">

                  {/* Card heading */}
                  <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
                    <div>
                      <p className="text-[9px] font-bold uppercase tracking-[0.25em] text-[#EC1676]">
                        Subscription renewal
                      </p>
                      <h2 className="mt-1 text-lg font-black">
                        Website Care Plan
                      </h2>
                    </div>

                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EC1676]/10">
                      <ShieldCheck className="h-5 w-5 text-[#EC1676]" />
                    </div>
                  </div>

                  {/* Price */}
                  <div className="px-5 py-6">
                    <div className="flex items-end justify-between">
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500">
                          Monthly subscription
                        </p>
                        <div className="mt-2 flex items-baseline gap-2">
                          <span className="text-sm font-bold text-[#EC1676]">
                            KSh
                          </span>
                          <span className="text-6xl font-black tracking-tighter">
                            350
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-gray-500">
                          Per month
                        </p>
                      </div>

                      <div className="mb-2 rounded-xl border border-[#EC1676]/20 bg-[#EC1676]/10 p-3">
                        <Zap size={23} className="text-[#EC1676]" />
                      </div>
                    </div>

                    <div className="my-6 h-px bg-white/10" />

                    <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">
                      Included services
                    </p>

                    <div className="grid grid-cols-2 gap-x-3 gap-y-4">
                      {features.map((feature) => (
                        <div key={feature} className="flex items-center gap-2">
                          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EC1676]/15">
                            <Check size={12} className="text-[#EC1676]" />
                          </span>
                          <span className="text-[11px] text-gray-300">
                            {feature}
                          </span>
                        </div>
                      ))}
                    </div>

                    <a
                      href={`${whatsapp}?text=${message}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-7 flex w-full items-center justify-center gap-2 rounded-lg bg-[#EC1676] px-5 py-4 text-sm font-extrabold text-white shadow-lg shadow-pink-950/30 transition hover:-translate-y-0.5 hover:bg-[#D80F68]"
                    >
                      <MessageCircle size={19} />
                      Renew Subscription
                      <ArrowUpRight size={17} />
                    </a>

                    <p className="mt-3 text-center text-[10px] text-gray-500">
                      Contact the administrator for payment details.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Bottom call to action */}
            <section className="flex flex-col justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.035] px-5 py-4 sm:flex-row sm:items-center">
              <div>
                <h3 className="text-sm font-bold">
                  Need help restoring your website?
                </h3>
                <p className="mt-1 text-xs text-gray-500">
                  Contact the administrator for assistance and renewal.
                </p>
              </div>

              <a
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 text-xs font-bold text-[#EC1676] transition hover:text-pink-300"
              >
                <Headphones size={16} />
                Contact Support
                <ArrowUpRight size={15} />
              </a>
            </section>

            {/* Footer */}
            <footer className="mt-6 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-5 sm:flex-row">
              <div>
                <p className="text-xs font-black tracking-[0.18em]">
                  WINCATE TOURS & TRAVELS
                </p>
                <p className="mt-1 text-[9px] tracking-[0.2em] text-gray-500">
                  DISCOVER • EXPLORE • EXPERIENCE
                </p>
              </div>

              <a
                href="https://wincatetours.co.ke"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-[10px] text-gray-500 transition hover:text-[#EC1676]"
              >
                <Globe size={14} />
                www.wincatetours.co.ke
              </a>
            </footer>

          </div>
        </div>
      </div>
    </main>
  );
}
