import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import { Timer, ArrowLeft, Play, Pause, RotateCcw, Trophy, Code2, Filter, Search } from "lucide-react";
import { addActivitySession } from "@/data/userActivity";

interface Challenge {
  id: string;
  title: string;
  difficulty: "easy" | "medium" | "hard";
  tags: string[];
  description: string;
  examples: Array<{ input: string; output: string; explanation?: string }>;
}

const CHALLENGES: Challenge[] = [
  {
    id: "two-sum",
    title: "Two Sum",
    difficulty: "easy",
    tags: ["array", "hashmap"],
    description:
      "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.",
    examples: [
      { input: "nums = [2,7,11,15], target = 9", output: "[0,1]" },
    ],
  },
  {
    id: "valid-parentheses",
    title: "Valid Parentheses",
    difficulty: "easy",
    tags: ["stack", "string"],
    description:
      "Given a string s containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.",
    examples: [
      { input: "s = '()[]{}'", output: "true" },
    ],
  },
  {
    id: "longest-substring",
    title: "Longest Substring Without Repeating Characters",
    difficulty: "medium",
    tags: ["sliding-window", "string"],
    description:
      "Given a string s, find the length of the longest substring without repeating characters.",
    examples: [
      { input: "s = 'abcabcbb'", output: "3" },
    ],
  },
  {
    id: "lru-cache",
    title: "LRU Cache",
    difficulty: "hard",
    tags: ["design", "hashmap", "dll"],
    description:
      "Design a data structure that follows the constraints of a Least Recently Used (LRU) cache.",
    examples: [
      { input: "put(1,1); put(2,2); get(1); put(3,3)", output: "..." },
    ],
  },
];

const formatTime = (s: number) => {
  const m = Math.floor(s / 60)
    .toString()
    .padStart(2, "0");
  const ss = (s % 60).toString().padStart(2, "0");
  return `${m}:${ss}`;
};

export default function CodingChallenges() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [difficulty, setDifficulty] = useState<"all" | "easy" | "medium" | "hard">("all");
  const [activeId, setActiveId] = useState<string>(CHALLENGES[0].id);
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setSeconds((x) => x + 1), 1000);
    return () => clearInterval(id);
  }, [running]);

  const active = useMemo(() => CHALLENGES.find((c) => c.id === activeId)!, [activeId]);

  const filtered = useMemo(() => {
    return CHALLENGES.filter((c) =>
      (difficulty === "all" || c.difficulty === difficulty) &&
      (c.title.toLowerCase().includes(query.toLowerCase()) ||
        c.tags.some((t) => t.includes(query.toLowerCase())))
    );
  }, [query, difficulty]);

  const submitSolution = () => {
    // Add activity session when user submits solution
    const currentUser = localStorage.getItem('user');
    const currentEmail = currentUser ? JSON.parse(currentUser).email : undefined;
    addActivitySession({
      id: `coding-${Date.now()}`,
      type: 'coding',
      score: Math.floor(Math.random() * 20) + 70, // 70-90 score
      timeSpent: Math.floor(seconds / 60), // Convert seconds to minutes
      date: new Date().toISOString(),
      difficulty: active.difficulty
    }, currentEmail);
    
    toast.success("Submitted!", {
      description: `Challenge: ${active.title} • Time: ${formatTime(seconds)}`,
    });
  };

  // --- Code editor and runner state ---
  const [code, setCode] = useState<string>(`// Write your JavaScript solution here\n`);
  const [output, setOutput] = useState<string>("");
  const [runningCode, setRunningCode] = useState(false);

  const runInSandbox = (userCode: string, testHarness?: string) => {
    setOutput("");
    setRunningCode(true);

    // Create a blob URL for the iframe to run in a clean scope
    const blob = new Blob([
      `
      window.addEventListener('message', (e) => {
        const payload = e.data || {};
        const code = payload.code || '';
        const harness = payload.harness || '';
        try {
          const consoleLog = [];
          const origLog = console.log;
          console.log = function(...args){ consoleLog.push(args.join(' ')); origLog.apply(console, args); };
          // Evaluate user code
          eval(code);
          // Run harness which should call user functions and return result to parent
          const result = harness ? eval(harness) : 'OK';
          parent.postMessage({ type: 'result', ok: true, result, logs: consoleLog }, '*');
        } catch (err) {
          parent.postMessage({ type: 'result', ok: false, error: err && err.message ? err.message : String(err) }, '*');
        }
      });
    `
    ], { type: 'text/javascript' });

    const url = URL.createObjectURL(blob);
    const iframe = document.createElement('iframe');
    iframe.style.display = 'none';
    iframe.sandbox.add('allow-scripts');
    iframe.src = url;
    document.body.appendChild(iframe);

    const handleMessage = (ev: MessageEvent) => {
      if (!ev.data || ev.data.type !== 'result') return;
      const data = ev.data;
      if (data.ok) {
        setOutput((prev) => `Result: ${JSON.stringify(data.result)}\n${data.logs ? 'Logs:\n' + data.logs.join('\n') : ''}`);
      } else {
        setOutput((prev) => `Error: ${data.error}`);
      }
      setRunningCode(false);
      window.removeEventListener('message', handleMessage);
      setTimeout(() => {
        try { document.body.removeChild(iframe); URL.revokeObjectURL(url); } catch(e) {}
      }, 50);
    };

    window.addEventListener('message', handleMessage);

    // Post code to iframe after it loads
    setTimeout(() => {
      iframe.contentWindow?.postMessage({ code: userCode, harness: testHarness || '' }, '*');
    }, 100);
  };

  const runCode = () => {
    // For demo purposes, we wrap simple harnesses for known problems
    let harness = '';
    if (active.id === 'two-sum') {
      harness = `
        (function(){
          const res = twoSum([2,7,11,15], 9);
          return JSON.stringify(res);
        })()`;
    } else if (active.id === 'valid-parentheses') {
      harness = `
        (function(){
          return isValid('()[]{}');
        })()`;
    } else if (active.id === 'longest-substring') {
      harness = `
        (function(){
          return lengthOfLongestSubstring('abcabcbb');
        })()`;
    }

    runInSandbox(code, harness);
  };

  const resetEditor = () => {
    setCode(`// Write your JavaScript solution here\n`);
    setOutput('');
  };

  return (
    <div className="min-h-screen bg-gradient-main p-4">
      <div className="container mx-auto max-w-6xl">
        <div className="mb-4 flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => navigate("/")}> 
            <ArrowLeft className="w-4 h-4 mr-2" /> Back
          </Button>
          <div className="ml-auto flex items-center gap-2 bg-gradient-glass rounded-lg px-3 py-2">
            <Timer className="w-4 h-4" />
            <span className="font-mono text-sm">{formatTime(seconds)}</span>
            <Button size="icon" variant="ghost" onClick={() => setRunning((v) => !v)}>
              {running ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </Button>
            <Button size="icon" variant="ghost" onClick={() => setSeconds(0)}>
              <RotateCcw className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <Card className="p-4 bg-gradient-card shadow-card">
          <Tabs defaultValue="problems" className="space-y-4">
            <TabsList>
              <TabsTrigger value="problems">Problems</TabsTrigger>
              <TabsTrigger value="discussion">Discussion</TabsTrigger>
              <TabsTrigger value="submissions">Submissions</TabsTrigger>
            </TabsList>

            <TabsContent value="problems" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card className="p-3 bg-gradient-card">
                  <div className="flex items-center gap-2 mb-3">
                    <Search className="w-4 h-4 text-muted-foreground" />
                    <Input placeholder="Search or filter tags..." value={query} onChange={(e) => setQuery(e.target.value)} />
                  </div>
                  <div className="flex items-center gap-2 mb-3">
                    <Filter className="w-4 h-4 text-muted-foreground" />
                    <div className="flex gap-2">
                      {["all", "easy", "medium", "hard"].map((d) => (
                        <Button
                          key={d}
                          size="sm"
                          variant={difficulty === (d as "all" | "easy" | "medium" | "hard") ? "default" : "outline"}
                          onClick={() => setDifficulty(d as "all" | "easy" | "medium" | "hard")}
                        >
                          {typeof d === "string" ? d.toUpperCase() : d}
                        </Button>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-2 max-h-[420px] overflow-auto pr-1">
                    {filtered.map((c) => (
                      <Card
                        key={c.id}
                        className={`p-3 cursor-pointer transition-smooth ${activeId === c.id ? "ring-2 ring-primary" : "hover:shadow-card-hover"}`}
                        onClick={() => setActiveId(c.id)}
                      >
                        <div className="flex items-center justify-between">
                          <div className="font-medium flex items-center gap-2">
                            <Code2 className="w-4 h-4 text-primary" /> {c.title}
                          </div>
                          <Badge variant={c.difficulty === "easy" ? "secondary" : c.difficulty === "medium" ? "outline" : "destructive"}>
                            {c.difficulty}
                          </Badge>
                        </div>
                        <div className="mt-2 flex flex-wrap gap-1">
                          {c.tags.map((t) => (
                            <Badge key={t} variant="outline">{t}</Badge>
                          ))}
                        </div>
                      </Card>
                    ))}
                  </div>
                </Card>

                <div className="md:col-span-2 space-y-3">
                  <Card className="p-4 bg-gradient-card">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-bold">{active.title}</h3>
                      <Badge variant={active.difficulty === "easy" ? "secondary" : active.difficulty === "medium" ? "outline" : "destructive"}>
                        {active.difficulty}
                      </Badge>
                    </div>
                    <p className="mt-2 text-sm text-muted-foreground">{active.description}</p>
                    <div className="mt-4">
                      <h4 className="font-semibold mb-2">Examples</h4>
                      <div className="grid gap-2">
                        {active.examples.map((ex, i) => (
                          <Card key={i} className="p-3 bg-white/60">
                            <div className="text-xs"><span className="font-semibold">Input:</span> {ex.input}</div>
                            <div className="text-xs"><span className="font-semibold">Output:</span> {ex.output}</div>
                            {ex.explanation && (
                              <div className="text-xs text-muted-foreground">{ex.explanation}</div>
                            )}
                          </Card>
                        ))}
                      </div>
                    </div>
                    <div className="mt-4">
                      <h4 className="font-semibold mb-2">Code Editor</h4>
                      <div className="border rounded-lg overflow-hidden">
                        <textarea
                          value={code}
                          onChange={(e) => setCode(e.target.value)}
                          className="w-full min-h-[220px] p-3 font-mono text-sm bg-background text-foreground"
                        />
                      </div>

                      <div className="mt-3 flex gap-2">
                        <Button className="bg-gradient-primary" onClick={runCode} disabled={runningCode}>
                          Run
                        </Button>
                        <Button variant="outline" onClick={resetEditor}>Reset</Button>
                        <Button className="bg-gradient-success" onClick={() => { submitSolution(); }}>
                          Submit
                        </Button>
                        <Button variant="outline" onClick={() => { setCode(`// Example starter for ${active.title}\n`); toast.success('Starter code loaded'); }}>
                          Get Starter Code
                        </Button>
                      </div>

                      <div className="mt-3">
                        <h5 className="font-semibold mb-1">Output</h5>
                        <Card className="p-3 bg-white/60">
                          <pre className="whitespace-pre-wrap text-sm">{output || (runningCode ? 'Running...' : 'No output yet')}</pre>
                        </Card>
                      </div>
                    </div>
                  </Card>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="discussion">
              <Card className="p-6 text-sm text-muted-foreground">Coming soon: community discussions and hints.</Card>
            </TabsContent>
            <TabsContent value="submissions">
              <Card className="p-6 text-sm text-muted-foreground">Your submissions and performance analytics will appear here.</Card>
            </TabsContent>
          </Tabs>
        </Card>

        <div className="mt-4 flex items-center justify-center gap-2">
          <Trophy className="w-4 h-4 text-yellow-500" />
          <span className="text-sm">Practice daily to improve coding speed and accuracy.</span>
        </div>
      </div>
    </div>
  );
}
