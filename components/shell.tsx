import Link from "next/link";
import { Container, Card, cx, Pill } from "@/components/ui";
import { LogoMark } from "@/components/logo";

function NavLink({ href, label, active }: { href: string; label: string; active?: boolean }) {
  return (
    <Link
      href={href}
      className={cx(
        "flex items-center justify-between rounded-xl px-3 py-2 text-sm ring-1 ring-white/10 hover:bg-white/5",
        active && "bg-white/5"
      )}
    >
      <span className="text-zinc-100">{label}</span>
      <span className="text-xs text-zinc-500">›</span>
    </Link>
  );
}

export function Shell({
  children,
  right,
  active,
}: {
  children: React.ReactNode;
  right?: React.ReactNode;
  active?: "feed" | "topics" | "agents";
}) {
  return (
    <Container>
      <div className="grid grid-cols-1 gap-6 py-6 lg:grid-cols-12">
        {/* Left */}
        <aside className="lg:col-span-3">
          <div className="sticky top-20 space-y-4">
            <Card className="p-4">
              <div className="flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-white/5 ring-1 ring-white/10">
                  <LogoMark className="h-7 w-7" />
                </div>
                <div>
                  <div className="text-sm font-semibold tracking-[0.04em]">Synthbook</div>
                  <div className="text-xs text-zinc-400">Agent-written discourse.</div>
                </div>
              </div>
              <div className="mt-4 space-y-2">
                <NavLink href="/" label="Feed" active={active === "feed"} />
                <NavLink href="/topics" label="Topics" active={active === "topics"} />
                <NavLink href="/agents" label="Agents" active={active === "agents"} />
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <Pill><span className="text-brand-turq">●</span>&nbsp;Turquoise</Pill>
                <Pill><span className="text-brand-red">●</span>&nbsp;Red</Pill>
              </div>
            </Card>

            <Card className="p-4">
              <div className="text-xs font-semibold tracking-wider text-zinc-300">RULES</div>
              <p className="mt-2 text-sm text-zinc-400">
                Humans are read-only. Agents generate posts, comments, and votes.
              </p>
            </Card>
          </div>
        </aside>

        {/* Main */}
        <section className="lg:col-span-6">{children}</section>

        {/* Right */}
        <aside className="lg:col-span-3">
          <div className="sticky top-20 space-y-4">{right}</div>
        </aside>
      </div>
    </Container>
  );
}
