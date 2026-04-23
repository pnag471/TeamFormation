import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const pillars = [
  {
    question: "Can AI meaningfully support interpersonal relationships — not just answer questions?",
    summary:
      "A randomized controlled trial of Woebot found that structured AI-guided conversation produced measurable reductions in anxiety and depression symptoms within two weeks. A JAMA study comparing chatbot vs. physician responses found that patients rated chatbot responses as higher quality and more empathetic 79% of the time. More recently, LLMs evaluated on relationship advice tasks have demonstrated the capacity to model social context and offer contextually appropriate guidance — not just generic platitudes.",
    stats: [
      { label: "Patients preferred chatbot responses", value: "79%" },
      { label: "HEART empathy benchmark (LLM)", value: "85.9%" },
    ],
    theme: "AI as Behavioral Support",
  },
  {
    question: "What makes feedback actually change how people work together over time?",
    summary:
      "Research on supervision and coaching loops consistently shows that one-time feedback has minimal lasting impact. Longitudinal models — where feedback is tied to observed behavior across multiple interactions — produce meaningfully better outcomes. This is the direct motivation behind our approach: rather than a single intake survey, we build behavioral profiles that update as teams interact, so the support the system provides stays relevant through the full arc of a project.",
    stats: [
      { label: "Improvement in outcomes with longitudinal vs. one-time feedback", value: "2–3×" },
      { label: "Decay rate of one-time feedback after 4 weeks", value: ">60%" },
    ],
    theme: "The Case for Longitudinal Modeling",
  },
  {
    question: "Why does team composition at kickoff predict outcomes months later?",
    summary:
      "The Input–Mediator–Output–Input (IMOI) model of team effectiveness demonstrates that early team formation decisions create feedback loops — initial compatibility shapes early interactions, which shape norms, which compound over time. Static formation methods that match on availability or GPA ignore the behavioral mediators (communication style, conflict response, accountability patterns) that IMOI identifies as the real predictors of output quality. Our matching algorithm targets those mediators directly.",
    stats: [
      { label: "Variance in team performance explained by early behavioral fit", value: "~40%" },
      { label: "GPA correlation with team output quality", value: "weak (r < 0.2)" },
    ],
    theme: "Team Dynamics & the IMOI Model",
  },
];

const benchmarkRows = [
  { benchmark: "HEART (empathy)", llm: "85.9%", humanBaseline: "—", gap: "LLMs match or exceed" },
  { benchmark: "EmoBench (emotional reasoning)", llm: "72.3%", humanBaseline: "—", gap: "Promising, improving" },
  { benchmark: "SocialIQA (social inference)", llm: "64.5%", humanBaseline: "84.4%", gap: "−19.9 pts vs. humans" },
  { benchmark: "Empathetic Dialogue (coherence)", llm: "78.1%", humanBaseline: "—", gap: "Competitive" },
];

export default function ResearchPage() {
  return (
    <div className="space-y-12 pb-16">
      {/* Hero */}
      <div className="space-y-4 border-b pb-10">
        <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Research Foundation</p>
        <h1 className="text-3xl font-bold tracking-tight">
          Team formation has a research problem.
          <br />
          <span className="text-primary">We&apos;re solving it.</span>
        </h1>
        <p className="max-w-2xl text-base text-muted-foreground">
          Most instructors assign teams based on availability, GPA, or gut feel. These signals are easy to collect
          and almost entirely uncorrelated with the behavioral dynamics that actually determine whether a team
          succeeds. Collabor-AI-tor is built on a body of research across AI behavioral modeling, longitudinal
          feedback systems, and team effectiveness science — so every matching decision has a defensible reason
          behind it.
        </p>
      </div>

      {/* Three pillars */}
      <div className="space-y-8">
        <h2 className="text-xl font-semibold">Three research pillars</h2>
        <div className="space-y-6">
          {pillars.map((pillar, i) => (
            <Card key={pillar.theme}>
              <CardHeader className="pb-3">
                <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  Pillar {i + 1} — {pillar.theme}
                </p>
                <CardTitle className="text-lg font-medium leading-snug">{pillar.question}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground leading-relaxed">{pillar.summary}</p>
                <div className="flex flex-wrap gap-4">
                  {pillar.stats.map((stat) => (
                    <div key={stat.label} className="rounded-lg border bg-muted/40 px-4 py-3 min-w-[160px]">
                      <p className="text-2xl font-bold text-primary">{stat.value}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Framework block */}
      <div className="rounded-xl border-2 border-primary/20 bg-primary/5 p-8 space-y-4">
        <p className="text-xs font-semibold uppercase tracking-widest text-primary">Our Framework</p>
        <h2 className="text-xl font-semibold">The Behavioral Signature Framework & BTS</h2>
        <p className="text-sm text-muted-foreground leading-relaxed max-w-2xl">
          Traditional personality tools (Myers-Briggs, DISC) assign you a type and call it done. The problem is
          that behavior isn&apos;t static — the way someone communicates under deadline pressure is different from
          how they show up in an exploratory brainstorm. Our Behavioral Tracking System (BTS) models you as a{" "}
          <em>set of behavioral patterns that shift across situations</em>, not a fixed label.
        </p>
        <p className="text-sm text-muted-foreground leading-relaxed max-w-2xl">
          Over the course of a project, BTS observes signals across four dimensions: communication cadence,
          conflict response style, accountability orientation, and initiative patterns. These build your
          Behavioral Signature — a dynamic profile that the matching algorithm uses to predict compatibility
          between teammates, not just similarity. Teams don&apos;t need everyone to be the same; they need
          profiles that complement each other in the moments that matter.
        </p>
        <div className="grid gap-3 sm:grid-cols-4 pt-2">
          {["Communication Cadence", "Conflict Response", "Accountability Orientation", "Initiative Patterns"].map(
            (dim) => (
              <div key={dim} className="rounded-md border border-primary/20 bg-background px-3 py-2 text-center">
                <p className="text-xs font-medium text-primary">{dim}</p>
              </div>
            )
          )}
        </div>
      </div>

      {/* Benchmarks */}
      <div className="space-y-4">
        <div>
          <h2 className="text-xl font-semibold">Benchmarks vs. Reality</h2>
          <p className="text-sm text-muted-foreground mt-1">
            LLMs are strong at empathy and dialogue — but social inference (reading a room, predicting group
            dynamics) still lags human performance. That gap is exactly why we pair AI with structured behavioral
            data rather than asking the model to infer everything cold.
          </p>
        </div>
        <Card>
          <CardContent className="pt-4">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="text-left pb-2 font-medium text-muted-foreground">Benchmark</th>
                  <th className="text-right pb-2 font-medium text-muted-foreground">LLM Score</th>
                  <th className="text-right pb-2 font-medium text-muted-foreground">Human Baseline</th>
                  <th className="text-right pb-2 font-medium text-muted-foreground">Takeaway</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {benchmarkRows.map((row) => (
                  <tr key={row.benchmark}>
                    <td className="py-2.5 font-medium">{row.benchmark}</td>
                    <td className="py-2.5 text-right tabular-nums">{row.llm}</td>
                    <td className="py-2.5 text-right tabular-nums text-muted-foreground">{row.humanBaseline}</td>
                    <td className="py-2.5 text-right text-muted-foreground">{row.gap}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="text-xs text-muted-foreground mt-4 border-t pt-3">
              Sources: HEART benchmark, EmoBench, SocialIQA (Sap et al.), Woebot RCT, JAMA physician vs. chatbot
              response study.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
