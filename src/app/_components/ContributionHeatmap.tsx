import axios from 'axios';
import { Flame } from 'lucide-react';

interface Day {
    date: string;
    count: number;
    level: number;
}

const levelStyle = (level: number) => {
    const opacity = [0.08, 0.3, 0.5, 0.75, 1][level] ?? 0.08;
    return {
        backgroundColor: `hsl(var(--primary) / ${opacity})`,
        boxShadow: level >= 3 ? '0 0 6px hsl(var(--primary) / 0.5)' : undefined
    };
};

const MONTHS = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec'
];

async function ContributionHeatmap() {
    // const [days, setDays] = useState<Day[]>([]);
    // const [total, setTotal] = useState(0);
    // const [loading, setLoading] = useState(true);
    // const [error, setError] = useState(false);

    const res = await axios.get(
        'https://github-contributions-api.jogruber.de/v4/naman22a?y=last'
    );
    if (!res.data) throw new Error('failed');
    const json = res.data;
    const days: Day[] = json.contributions ?? [];
    const total: number = json.total?.lastYear ?? 0;

    // build week columns starting on Sunday
    const weeks: (Day | null)[][] = [];
    if (days.length) {
        let week: (Day | null)[] = [];
        const firstDow = new Date(days[0].date).getUTCDay();
        for (let i = 0; i < firstDow; i++) week.push(null);
        for (const d of days) {
            week.push(d);
            if (week.length === 7) {
                weeks.push(week);
                week = [];
            }
        }
        if (week.length) {
            while (week.length < 7) week.push(null);
            weeks.push(week);
        }
    }

    return (
        <section className="py-20">
            <div className="container max-w-5xl mx-auto px-4">
                <h2 className="font-mono text-2xl text-primary mb-10 glow-text">
                    <span className="text-muted-foreground">//</span>{' '}
                    contribution heatmap
                </h2>

                <p className="font-mono text-xs text-muted-foreground mb-6">
                    <span className="text-primary">$</span> git log
                    --since=1.year --graph
                </p>

                <div className="terminal-card overflow-x-auto">
                    <div className="min-w-[720px]">
                        <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-2 text-muted-foreground">
                                <Flame size={14} />
                                <span className="font-mono text-xs">
                                    {total} contributions in the last year
                                </span>
                            </div>
                        </div>

                        <div className="flex gap-[3px] mb-1 pl-[26px]">
                            {weeks.map((w, i) => {
                                const first = w.find(Boolean) as
                                    | Day
                                    | undefined;
                                const showLabel =
                                    first &&
                                    new Date(first.date).getUTCDate() <= 7;
                                return (
                                    <div
                                        key={i}
                                        className="w-[11px] font-mono text-[9px] text-muted-foreground"
                                    >
                                        {showLabel
                                            ? MONTHS[
                                                  new Date(
                                                      first!.date
                                                  ).getUTCMonth()
                                              ]
                                            : ''}
                                    </div>
                                );
                            })}
                        </div>

                        <div className="flex gap-[3px]">
                            <div className="flex flex-col gap-[3px] mr-1 w-[22px]">
                                {['', 'Mon', '', 'Wed', '', 'Fri', ''].map(
                                    (d, i) => (
                                        <div
                                            key={i}
                                            className="h-[11px] font-mono text-[9px] text-muted-foreground leading-[11px]"
                                        >
                                            {d}
                                        </div>
                                    )
                                )}
                            </div>
                            {weeks.map((w, i) => (
                                <div
                                    key={i}
                                    className="flex flex-col gap-[3px]"
                                >
                                    {w.map((d, j) =>
                                        d ? (
                                            <div
                                                key={j}
                                                title={`${d.count} contributions on ${d.date}`}
                                                className="w-[11px] h-[11px] rounded-[2px] border border-border/50"
                                                style={levelStyle(d.level)}
                                            />
                                        ) : (
                                            <div
                                                key={j}
                                                className="w-[11px] h-[11px]"
                                            />
                                        )
                                    )}
                                </div>
                            ))}
                        </div>

                        <div className="flex items-center gap-2 mt-4 justify-end">
                            <span className="font-mono text-[10px] text-muted-foreground">
                                less
                            </span>
                            {[0, 1, 2, 3, 4].map((l) => (
                                <div
                                    key={l}
                                    className="w-[11px] h-[11px] rounded-[2px] border border-border/50"
                                    style={levelStyle(l)}
                                />
                            ))}
                            <span className="font-mono text-[10px] text-muted-foreground">
                                more
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default ContributionHeatmap;
