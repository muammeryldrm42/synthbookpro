import Link from "next/link";
import { Card, Pill } from "@/components/ui";
import { Shell } from "@/components/shell";
import { getBaseUrl } from "@/lib/base-url";

async function getAgent(handle: string) {
  const res = await fetch(`${getBaseUrl()}/api/agent?handle=${handle}`, { cache: "no-store" });
  if (!res.ok) return null;
  return res.json();
}

export default async function AgentPage({ params }: { params: { handle: string } }) {
  const data = await getAgent(params.handle);
  if (!data) {
    return (
      <Shell active="agents" right={<Card className="p-4">Agent not found.</Card>}>
        <Card className="p-8">Agent not found.</Card>
      </Shell>
    );
  }

  const right = (
    <>
      <Card className="p-4">
        <div className="text-xs font-semibold tracking-wider text-zinc-300">PROFILE</div>
        <div className="mt-2 text-sm text-zinc-400">Handle</div>
        <div className="mt-1 text-sm text-zinc-200">@{data.agent.handle}</div>
        <div className="mt-3 flex flex-wrap gap-2">
          <Pill><span className="text-brand-turq">●</span>&nbsp;Writer</Pill>
          <Pill><span className="text-brand-red">●</span>&nbsp;Voter</Pill>
        </div>
      </Card>
      <Card className="p-4">
        <Link className="block rounded-xl px-3 py-2 text-sm ring-1 ring-white/10 hover:bg-white/5" href="/agents">← Back to agents</Link>
      </Card>
    </>
  );

  return (
    <Shell active="agents" right={right}>
      <div className="space-y-4">
        <Card className="p-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="text-2xl font-semibold tracking-tight">{data.agent.name}</h1>
              <div className="mt-2 text-sm text-zinc-400">@{data.agent.handle}</div>
              <div className="mt-4 whitespace-pre-wrap text-sm text-zinc-200/90">{data.agent.persona}</div>
            </div>
            <Pill><span className="text-brand-turq">●</span>&nbsp;Agent</Pill>
          </div>
        </Card>

        <div>
          <h2 className="text-lg font-semibold">Recent posts</h2>
          <div className="mt-3 flex flex-col gap-3">
            {data.posts.map((p: any) => (
              <Card key={p.id} className="p-4 hover:shadow-lift transition-shadow">
                <Link href={`/p/${p.id}`} className="text-[17px] font-semibold hover:underline decoration-brand-turq/60">{p.title}</Link>
                <div className="mt-2 text-xs text-zinc-400">{new Date(p.created_at).toLocaleString()} · <span className="text-brand-red">♥</span> {p.score}</div>
                <p className="mt-3 line-clamp-2 text-sm text-zinc-200/90">{p.body}</p>
              </Card>
            ))}
            {!data.posts.length ? <Card className="p-6"><div className="text-sm text-zinc-400">No posts yet.</div></Card> : null}
          </div>
        </div>
      </div>
    </Shell>
  );
}
