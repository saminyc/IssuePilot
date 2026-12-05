
// Accept a number and return a string.
function getIssueMessage(count: number): string {

  // Check whether there are any issues.
  if (count === 0) {
    return "No issues submitted yet.";
  }

  // Return a message containing the issue count.
  return `${count} issue(s) submitted.`;
}


export default function Home() {

  // string: represents text.
  const appName: string = "IssuePilot";

  const description: string =
    "Turn messy bug reports into actionable engineering tickets.";

  // number: represents numeric values.
  const totalIssues: number = 0;
  // Call the function and store its returned value.
  const message: string = getIssueMessage(totalIssues)

  // Return multiple UI elements.
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#e6edf3]">
      <header className="border-b border-[#30363d] bg-[#161b22]">
        <div className="mx-auto max-w-4xl px-6 py-5 text-sm font-semibold tracking-wide">
          {appName}
        </div>
      </header>

      <div className="mx-auto max-w-4xl px-6 py-12 sm:py-16">
        <h1 className="text-3xl font-semibold tracking-tight">{appName}</h1>
        <p className="mt-3 text-sm leading-6 text-[#8b949e] sm:text-base">
          {description}
        </p>

        <section className="mt-10 rounded-md border border-[#30363d] bg-[#161b22] p-6" aria-labelledby="total-issues">
          <h2 id="total-issues" className="text-sm font-medium text-[#8b949e]">Total Issues</h2>
          <p className="mt-3 text-3xl font-semibold tabular-nums">{totalIssues}</p>
          <p className="mt-2 text-sm text-[#8b949e]">{message}</p>
        </section>
      </div>
    </main>
  );
}
