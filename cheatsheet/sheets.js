const sheets={
 "python": {
  "name": "Python",
  "icon": "python",
  "v": "Python 3.11+",
  "url": "docs.python.org/3/",
  "desc": "From everyday syntax to files, generators and async tasks.",
  "cards": [
   [
    "Basics",
    "Variables & types",
    "Use type hints to document intent. Python still determines types at runtime.",
    "name: str = \"Ada\"\ncount = int(\"42\")\nprice = 9.5\nready = count > 0\nprint(type(price))  # <class 'float'>\n"
   ],
   [
    "Basics",
    "Strings & formatting",
    "Strip outer whitespace before splitting. An f-string can format numbers directly.",
    "text = \"  red,blue  \"\ntags = text.strip().split(\",\")\nprint(\" / \".join(tags))  # red / blue\nprint(f\"{3.14159:.2f}\")  # 3.14\n"
   ],
   [
    "Basics",
    "Arithmetic",
    "Floor division rounds down. Use divmod when you need both parts.",
    "print(17 / 5)       # 3.4\nprint(17 // 5)      # 3\nprint(17 % 5)       # 2\nprint(2 ** 8)       # 256\nprint(divmod(17, 5))  # (3, 2)\n"
   ],
   [
    "Basics",
    "Conditions",
    "Comparisons can be chained. Check for a missing value with is None.",
    "score = 84\nif score is None:\n    print(\"Missing\")\nelif 80 <= score <= 100:\n    print(\"Pass\")\nelse:\n    print(\"Review\")\n"
   ],
   [
    "Collections",
    "Lists & slices",
    "Indexes start at zero. A slice excludes the stop index and returns a new list.",
    "a = [3, 1, 4, 2]\na.append(5)\nprint(a[-1])    # 5\nprint(a[1:3])   # [1, 4]\nprint(a[::-1])  # reversed copy\n"
   ],
   [
    "Collections",
    "Dictionaries",
    "Use get for a fallback and items to iterate over key-value pairs.",
    "counts = {}\nfor word in \"a b a\".split():\n    counts[word] = counts.get(word, 0) + 1\nfor key, n in counts.items():\n    print(key, n)\n"
   ],
   [
    "Collections",
    "Sets & tuples",
    "Set operations remove duplicates. Tuples unpack into named variables.",
    "a, b = {1, 2}, {2, 3}\nprint(a & b)  # {2}\nprint(a | b)  # {1, 2, 3}\nprint(a - b)  # {1}\nx, y = (10, 20)\n"
   ],
   [
    "Collections",
    "Loops & comprehensions",
    "Use enumerate for positions and zip to pair values. strict catches unequal lengths.",
    "names = [\"Ada\", \"Lin\"]\nfor i, name in enumerate(names, 1):\n    print(i, name)\nids = dict(zip(names, [7, 9], strict=True))\neven = [x*x for x in range(8) if x%2 == 0]\n"
   ],
   [
    "Collections",
    "Sorting by a key",
    "sorted returns a new list. list.sort changes the original and returns None.",
    "rows = [(\"A\", 4), (\"B\", 9)]\ntop = sorted(rows, key=lambda r: r[1],\n             reverse=True)\nprint(top[0])  # ('B', 9)\n"
   ],
   [
    "Functions",
    "Arguments & defaults",
    "The star makes tax keyword-only. Avoid mutable defaults shared between calls.",
    "def total(*prices: float, tax=0.0):\n    return sum(prices) * (1 + tax)\n\nprint(total(10, 20, tax=0.1))  # 33.0\n"
   ],
   [
    "Functions",
    "Generators",
    "Yield one value at a time. Iterating consumes the generator.",
    "def squares(n):\n    for i in range(n):\n        yield i * i\n\ng = squares(4)\nprint(next(g), list(g))  # 0 [1, 4, 9]\n"
   ],
   [
    "Functions",
    "Data classes",
    "Generate an initializer and equality checks. A factory gives each instance its own list.",
    "from dataclasses import dataclass, field\n\n@dataclass\nclass Task:\n    title: str\n    tags: list[str] = field(default_factory=list)\n"
   ],
   [
    "Runtime",
    "Files & JSON",
    "Read UTF-8 text with pathlib. write_text replaces an existing file.",
    "from pathlib import Path\nimport json\n\np = Path(\"demo.json\")\np.write_text(json.dumps({\"id\": 7}), encoding=\"utf8\")\ndata = json.loads(p.read_text(encoding=\"utf8\"))\n"
   ],
   [
    "Runtime",
    "Exceptions",
    "Catch specific failures. The else block runs only after a successful try.",
    "try:\n    age = int(input(\"Age? \"))\nexcept ValueError:\n    print(\"Enter a whole number\")\nelse:\n    print(age)\n"
   ],
   [
    "Runtime",
    "Concurrent tasks",
    "Use gather for independent async operations. Run this entry point in a script.",
    "import asyncio\n\nasync def main():\n    jobs = [asyncio.sleep(1, i) for i in range(3)]\n    print(await asyncio.gather(*jobs))\n\nasyncio.run(main())\n"
   ],
   [
    "Runtime",
    "Virtual environments",
    "Run in a terminal. Activate with the command for your shell before installing packages.",
    "python -m venv .venv\n# PowerShell\n.venv\\Scripts\\Activate.ps1\n# Bash\nsource .venv/bin/activate\npython -m pip install requests\n"
   ]
  ]
 },
 "gcp": {
  "name": "GCP",
  "icon": "googlecloud",
  "v": "Google Cloud CLI \u00b7 Bash",
  "url": "cloud.google.com/docs",
  "desc": "Choose a project, inspect resources and deploy services with gcloud.",
  "cards": [
   [
    "Setup",
    "Sign in & select a project",
    "Replace the project ID first. The selected project persists in your active configuration.",
    "gcloud auth login\nexport PROJECT=\"your-project-id\"\nexport REGION=\"us-central1\"\ngcloud config set project \"$PROJECT\"\ngcloud config list\n"
   ],
   [
    "Setup",
    "Local application credentials",
    "Client libraries use Application Default Credentials. CLI login has a separate credential store.",
    "gcloud auth application-default login\ngcloud auth application-default set-quota-project \"$PROJECT\"\n"
   ],
   [
    "Setup",
    "Inspect service APIs",
    "List enabled APIs before enabling services. Changes require Service Usage permissions.",
    "gcloud services list --enabled\ngcloud services enable run.googleapis.com \\\n  cloudbuild.googleapis.com \\\n  artifactregistry.googleapis.com\n"
   ],
   [
    "Setup",
    "Filter & format",
    "Use projections for readable output or value for scripts.",
    "gcloud compute instances list \\\n  --filter='status=RUNNING' \\\n  --format='table(name,zone.basename(),status)'\n"
   ],
   [
    "IAM",
    "Review access",
    "Flatten project bindings to find directly assigned roles. Inherited roles are separate.",
    "gcloud projects get-iam-policy \"$PROJECT\" \\\n  --flatten='bindings[].members' \\\n  --filter='bindings.members:user:you@example.com' \\\n  --format='table(bindings.role)'\n"
   ],
   [
    "IAM",
    "Service accounts",
    "Prefer an attached service account for workloads. Inspect identities before assigning roles.",
    "gcloud iam service-accounts list\ngcloud iam roles describe roles/run.invoker\n"
   ],
   [
    "Storage",
    "Inspect buckets",
    "Bucket names are globally unique. Replace the example name with an existing bucket.",
    "export BUCKET=\"gs://your-bucket\"\ngcloud storage buckets list\ngcloud storage buckets describe \"$BUCKET\"\ngcloud storage ls \"$BUCKET/\"\n"
   ],
   [
    "Storage",
    "Copy objects",
    "Avoid replacing existing objects. Preview a sync before writing data.",
    "gcloud storage cp --no-clobber report.csv \"$BUCKET/\"\ngcloud storage rsync ./assets \"$BUCKET/assets\" \\\n  --recursive --dry-run\n"
   ],
   [
    "Storage",
    "BigQuery cost check",
    "A dry run estimates bytes processed. LIMIT alone may still scan the full table.",
    "bq query --use_legacy_sql=false --dry_run \\\n  'SELECT name, SUM(number) AS n\n   FROM `bigquery-public-data.usa_names.usa_1910_current`\n   GROUP BY name ORDER BY n DESC LIMIT 10'\n"
   ],
   [
    "Compute",
    "Inspect a VM",
    "A zone identifies the VM within a project. Regions contain multiple zones.",
    "gcloud compute zones list\ngcloud compute instances describe demo \\\n  --zone=us-central1-a \\\n  --format='yaml(status,machineType,networkInterfaces)'\n"
   ],
   [
    "Compute",
    "Cloud Run deployment",
    "From an app directory, build and deploy a private service. Builds, storage and traffic can incur charges.",
    "gcloud run deploy demo --source=. \\\n  --region=\"$REGION\" --no-allow-unauthenticated\ngcloud run services describe demo \\\n  --region=\"$REGION\" --format='value(status.url)'\n"
   ],
   [
    "Compute",
    "Review revisions",
    "Check traffic allocation before routing requests to a different revision.",
    "gcloud run revisions list --service=demo \\\n  --region=\"$REGION\"\ngcloud run services describe demo \\\n  --region=\"$REGION\" --format='yaml(status.traffic)'\n"
   ],
   [
    "Compute",
    "GKE context",
    "Getting credentials changes the active kubectl context. Verify it before issuing commands.",
    "gcloud container clusters list\ngcloud container clusters get-credentials demo \\\n  --region=\"$REGION\"\nkubectl config current-context\nkubectl get pods -A\n"
   ],
   [
    "Operations",
    "Read error logs",
    "Filter by resource and severity. Bound the time range and result count.",
    "gcloud logging read \\\n  'resource.type=\"cloud_run_revision\" AND severity>=ERROR' \\\n  --freshness=1h --limit=20 --format=json\n"
   ],
   [
    "Operations",
    "Pub/Sub inspection",
    "Topics receive messages. Each subscription tracks delivery and acknowledgements independently.",
    "gcloud pubsub topics list\ngcloud pubsub subscriptions describe demo-sub \\\n  --format='yaml(topic,ackDeadlineSeconds,retryPolicy)'\n"
   ],
   [
    "Operations",
    "Network inventory",
    "Inspect VPCs, regional subnets and firewall rules before troubleshooting connectivity.",
    "gcloud compute networks list\ngcloud compute networks subnets list\ngcloud compute firewall-rules list\n"
   ]
  ]
 },
 "javascript": {
  "name": "JavaScript",
  "icon": "javascript",
  "v": "ES2022+ \u00b7 Browser",
  "url": "developer.mozilla.org/en-US/docs/Web/JavaScript",
  "desc": "Work with values, collections, browser events and asynchronous requests.",
  "cards": [
   [
    "Language",
    "Bindings & equality",
    "const fixes the binding. Object properties can still change. Strict equality avoids coercion.",
    "const user = { name: \"Ada\" };\nuser.name = \"Lin\";\nlet visits = 0;\nvisits++;\nconsole.log(0 === \"0\"); // false\n"
   ],
   [
    "Language",
    "Safe defaults",
    "Optional chaining stops on null or undefined. Nullish coalescing preserves zero and false.",
    "const settings = { audio: { volume: 0 } };\nconst level = settings.audio?.volume ?? 50;\nconsole.log(level); // 0\n"
   ],
   [
    "Language",
    "Destructuring & spread",
    "Rename fields during extraction. Spread creates a shallow copy.",
    "const item = { id: 7, price: 10 };\nconst { id: key, ...details } = item;\nconst sale = { ...item, price: 8 };\nconsole.log(key, details.price); // 7 10\n"
   ],
   [
    "Language",
    "Functions & closures",
    "A returned function retains access to variables from its enclosing scope.",
    "function counter(start = 0) {\n  return () => ++start;\n}\nconst next = counter(4);\nconsole.log(next(), next()); // 5 6\n"
   ],
   [
    "Language",
    "Template strings & regex",
    "Use interpolation for strings and capture groups for structured text.",
    "const tag = \"issue-42\";\nconst match = /^issue-(\\d+)$/.exec(tag);\nif (match) console.log(`Ticket #${match[1]}`);\n"
   ],
   [
    "Collections",
    "Filter, map & reduce",
    "Filter selects elements, map transforms them and reduce folds them into one value.",
    "const total = [1, 2, 3, 4]\n  .filter(n => n % 2 === 0)\n  .map(n => n * 10)\n  .reduce((sum, n) => sum + n, 0);\n// 60\n"
   ],
   [
    "Collections",
    "Find & test",
    "find can return undefined. some and every always return booleans.",
    "const scores = [7, 8, 10];\nscores.find(n => n > 7);  // 8\nscores.some(n => n < 5);  // false\nscores.every(n => n > 0); // true\n"
   ],
   [
    "Collections",
    "Numeric sorting",
    "Default sorting compares strings. Copy first to preserve input order.",
    "const values = [10, 2, 5];\nconst asc = [...values].sort((a, b) => a - b);\nconsole.log(asc.at(-1)); // 10\n"
   ],
   [
    "Collections",
    "Map & Set",
    "Use a Set for uniqueness and a Map for arbitrary keys.",
    "const ids = [...new Set([1, 1, 2])];\nconst counts = new Map();\nfor (const id of [1, 1, 2]) {\n  counts.set(id, (counts.get(id) ?? 0) + 1);\n}\n"
   ],
   [
    "Async",
    "Fetch JSON",
    "HTTP error responses still resolve. Check status before parsing.",
    "async function load(url, signal) {\n  const res = await fetch(url, { signal });\n  if (!res.ok) throw new Error(String(res.status));\n  return res.json();\n}\n"
   ],
   [
    "Async",
    "Parallel requests",
    "Use load from Fetch JSON in a module. Promise.all rejects on the first failure.",
    "try {\n  const [a, b] = await Promise.all([\n    load(\"/api/a\"), load(\"/api/b\")\n  ]);\n  console.log(a, b);\n} catch (err) { console.error(err); }\n"
   ],
   [
    "Async",
    "Cancellation",
    "Pass the same signal to related requests. Clear the timer on completion.",
    "const ctl = new AbortController();\nconst timer = setTimeout(() => ctl.abort(), 5000);\nload(\"/api/items\", ctl.signal)\n  .then(console.log)\n  .catch(console.error)\n  .finally(() => clearTimeout(timer));\n"
   ],
   [
    "Browser",
    "Event delegation",
    "Listen on a parent to handle buttons added later. closest handles nested icons.",
    "document.querySelector(\"#list\")\n  ?.addEventListener(\"click\", event => {\n    const btn = event.target.closest(\"button[data-id]\");\n    if (btn) console.log(btn.dataset.id);\n  });\n"
   ],
   [
    "Browser",
    "Create DOM nodes",
    "Use textContent to render plain text safely.",
    "const li = document.createElement(\"li\");\nli.textContent = \"<example>\";\ndocument.querySelector(\"ul\")?.append(li);\n"
   ],
   [
    "Browser",
    "Local storage",
    "Values are strings. Handle malformed data and storage restrictions.",
    "try {\n  localStorage.setItem(\"tags\", JSON.stringify([\"js\"]));\n  const tags = JSON.parse(localStorage.getItem(\"tags\") ?? \"[]\");\n  console.log(tags);\n} catch (err) { console.warn(err); }\n"
   ],
   [
    "Browser",
    "ES modules",
    "Put exports and imports in separate files. Load the entry script with type=\"module\".",
    "// math.js\nexport const double = n => n * 2;\n// app.js\nimport { double } from \"./math.js\";\nconsole.log(double(4));\n"
   ]
  ]
 },
 "dotnet": {
  "name": ".NET",
  "icon": "dotnet",
  "v": ".NET 8+ \u00b7 C# 12",
  "url": "learn.microsoft.com/en-us/dotnet/",
  "desc": "Build C# projects, query data and serve HTTP endpoints with ASP.NET Core.",
  "cards": [
   [
    "CLI",
    "Create & run",
    "Use a console project for top-level C# examples. The SDK restores dependencies during build.",
    "dotnet --list-sdks\ndotnet new console -n Demo\ncd Demo\ndotnet build\ndotnet run\n"
   ],
   [
    "CLI",
    "Packages & publishing",
    "Run from the project folder. A framework-dependent build needs the runtime on the host.",
    "dotnet add package Dapper\ndotnet list package\ndotnet publish -c Release --self-contained false\n"
   ],
   [
    "C#",
    "Types & interpolation",
    "Use decimal for base-ten amounts. Currency formatting follows the current culture.",
    "var name = \"Ada\";\nint quantity = 3;\ndecimal price = 4.50m;\nConsole.WriteLine($\"{name}: {price * quantity:C2}\");\n"
   ],
   [
    "C#",
    "Nullable values",
    "TryParse avoids exceptions for invalid input. The fallback handles missing text.",
    "string? raw = Console.ReadLine();\nint count = int.TryParse(raw, out var n) ? n : 0;\nConsole.WriteLine(raw?.Trim() ?? \"Missing\");\n"
   ],
   [
    "C#",
    "Switch expressions",
    "Patterns are evaluated in order. The discard handles remaining inputs.",
    "static string Band(int n) => n switch\n{\n    < 0 or > 100 => \"Invalid\",\n    >= 80 => \"High\",\n    _ => \"Standard\"\n};\n"
   ],
   [
    "C#",
    "Records & copies",
    "Records compare by value. A with expression makes a shallow copy.",
    "var a = new Product(\"Tea\", 5m);\nvar b = a with { Price = 4m };\nConsole.WriteLine(a == b); // False\n\nrecord Product(string Name, decimal Price);\n"
   ],
   [
    "Data",
    "Lists & dictionaries",
    "Collection expressions need a target type. TryGetValue combines lookup and presence testing.",
    "List<int> ids = [3, 5, 8];\nids.Add(13);\nvar names = new Dictionary<int, string> { [3] = \"Ada\" };\nif (names.TryGetValue(3, out var name))\n    Console.WriteLine(name);\n"
   ],
   [
    "Data",
    "LINQ pipelines",
    "Where and Select defer execution. ToArray materializes the results.",
    "int[] values = [1, 4, 3, 2];\nvar result = values.Where(x => x > 1)\n    .OrderByDescending(x => x)\n    .Select(x => x * 10)\n    .ToArray(); // 40, 30, 20\n"
   ],
   [
    "Data",
    "Group & aggregate",
    "GroupBy partitions values by key. Count operates on each group.",
    "string[] tags = [\"web\", \"api\", \"web\"];\nvar counts = tags.GroupBy(x => x)\n    .ToDictionary(g => g.Key, g => g.Count());\nConsole.WriteLine(counts[\"web\"]); // 2\n"
   ],
   [
    "Data",
    "JSON round trip",
    "Deserialize can return null. Use the same naming options in both directions.",
    "using System.Text.Json;\nvar json = JsonSerializer.Serialize(new[] { 1, 2 });\nvar ids = JsonSerializer.Deserialize<int[]>(json);\nConsole.WriteLine(ids?.Length);\n"
   ],
   [
    "Async",
    "Files & exceptions",
    "Catch specific I/O failures. Await releases the caller while the operation is pending.",
    "try {\n    var text = await File.ReadAllTextAsync(\"data.txt\");\n    Console.WriteLine(text);\n} catch (IOException e) {\n    Console.Error.WriteLine(e.Message);\n}\n"
   ],
   [
    "Async",
    "Cancellation & concurrency",
    "Pass the token through to each operation. Dispose the source when finished.",
    "using var cts = new CancellationTokenSource(3000);\nawait Task.WhenAll(\n    Task.Delay(100, cts.Token),\n    Task.Delay(200, cts.Token));\n"
   ],
   [
    "Web",
    "Minimal API",
    "Use dotnet new web and replace Program.cs. A route constraint accepts integer IDs.",
    "var builder = WebApplication.CreateBuilder(args);\nvar app = builder.Build();\napp.MapGet(\"/items/{id:int}\", (int id) =>\n    Results.Ok(new { id }));\napp.Run();\n"
   ],
   [
    "Web",
    "Dependency injection",
    "Register before Build. Scoped services live for one request. Singletons span requests.",
    "builder.Services.AddSingleton<TimeProvider>(TimeProvider.System);\n// After Build, before Run\napp.MapGet(\"/now\", (TimeProvider clock) =>\n    clock.GetUtcNow());\n"
   ],
   [
    "Web",
    "HTTP client factory",
    "Register the factory before Build. Pass request cancellation through to outbound calls.",
    "builder.Services.AddHttpClient();\n// After Build, before Run\napp.MapGet(\"/example\", async (IHttpClientFactory f,\n    CancellationToken ct) => await f.CreateClient()\n    .GetStringAsync(\"https://example.com\", ct));\n"
   ],
   [
    "Web",
    "Unit tests",
    "Create a test project with dotnet new xunit. Run dotnet test in its folder.",
    "using Xunit;\npublic class MathTests {\n    [Theory]\n    [InlineData(-2, 2)]\n    [InlineData(0, 0)]\n    public void Absolute(int x, int expected) =>\n        Assert.Equal(expected, Math.Abs(x));\n}\n"
   ]
  ]
 },
 "css": {
  "name": "CSS",
  "icon": "css",
  "v": "Modern CSS",
  "url": "developer.mozilla.org/en-US/docs/Web/CSS",
  "desc": "Control the cascade, layout, typography and responsive behavior.",
  "cards": [
   [
    "Foundations",
    "Box sizing",
    "Include padding and borders in declared dimensions. Pseudo-elements need the same rule.",
    "*, *::before, *::after {\n  box-sizing: border-box;\n}\nbody { margin: 0; }\n"
   ],
   [
    "Foundations",
    "Custom properties",
    "Variables inherit by default. Override them locally and supply fallbacks at the point of use.",
    ":root { --ink: #111; --paper: white; }\n.dark { --ink: white; --paper: #111; }\narticle {\n  color: var(--ink, black);\n  background: var(--paper);\n}\n"
   ],
   [
    "Foundations",
    "Selectors",
    "The child combinator matches direct children. :has selects a parent by its contents.",
    "nav > a:hover { text-decoration: underline; }\nli:nth-child(odd) { background: #eee; }\nlabel:has(input:checked) { font-weight: 700; }\n"
   ],
   [
    "Foundations",
    "Cascade layers",
    "For normal declarations, later layers win over earlier ones. Unlayered rules outrank both.",
    "@layer base, components;\n@layer base { #menu a { color: gray; } }\n@layer components { .link { color: black; } }\n"
   ],
   [
    "Layout",
    "Flex rows",
    "Use the main axis for distribution and the cross axis for alignment.",
    ".toolbar {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: 1rem;\n}\n"
   ],
   [
    "Layout",
    "Auto-fitting grid",
    "Fit as many tracks as possible. The inner minimum prevents overflow on narrow screens.",
    ".gallery {\n  display: grid;\n  grid-template-columns:\n    repeat(auto-fit, minmax(min(16rem, 100%), 1fr));\n  gap: 1rem;\n}\n"
   ],
   [
    "Layout",
    "Centering",
    "Grid centers a single child on both axes. Dynamic viewport units follow browser chrome.",
    ".screen {\n  min-height: 100dvh;\n  display: grid;\n  place-items: center;\n}\n"
   ],
   [
    "Layout",
    "Positioning",
    "Absolute elements use a positioned ancestor. Sticky elements follow the nearest scrolling ancestor.",
    ".frame { position: relative; }\n.badge { position: absolute; inset: 1rem 1rem auto auto; }\nheader { position: sticky; top: 0; z-index: 2; }\n"
   ],
   [
    "Responsive",
    "Fluid sizing",
    "Clamp a preferred value between a lower and upper bound.",
    "h1 { font-size: clamp(2rem, 1rem + 4vw, 5rem); }\nmain {\n  width: min(72rem, 100% - 2rem);\n  margin-inline: auto;\n}\n"
   ],
   [
    "Responsive",
    "Media queries",
    "Start with one column. Add a sidebar only when the viewport allows it.",
    ".page { display: grid; gap: 2rem; }\n@media (min-width: 60rem) {\n  .page { grid-template-columns: 14rem minmax(0, 1fr); }\n}\n"
   ],
   [
    "Responsive",
    "Container queries",
    "Style descendants based on the width available within a component.",
    ".slot { container-type: inline-size; }\n@container (min-width: 30rem) {\n  .card { display: flex; }\n}\n"
   ],
   [
    "Responsive",
    "Image crops",
    "Cover fills the reserved rectangle. Object position controls which part remains visible.",
    "img.cover {\n  width: 100%;\n  aspect-ratio: 16 / 9;\n  object-fit: cover;\n  object-position: center 30%;\n}\n"
   ],
   [
    "Details",
    "Readable text",
    "Limit line length and allow long URLs to break.",
    ".prose {\n  max-width: 65ch;\n  line-height: 1.6;\n  overflow-wrap: anywhere;\n}\n"
   ],
   [
    "Details",
    "Truncation",
    "A single-line ellipsis needs constrained width. Keep the full text accessible.",
    ".title {\n  min-width: 0;\n  overflow: hidden;\n  white-space: nowrap;\n  text-overflow: ellipsis;\n}\n"
   ],
   [
    "Details",
    "Keyboard focus",
    "Use an offset outline that contrasts with its surroundings.",
    ":where(a, button, input):focus-visible {\n  outline: 3px solid currentColor;\n  outline-offset: 4px;\n}\n"
   ],
   [
    "Details",
    "Reduced motion",
    "Opt into movement only when the user allows it.",
    "@media (prefers-reduced-motion: no-preference) {\n  .tile { transition: transform 180ms ease; }\n  .tile:hover { transform: translateY(-3px); }\n}\n"
   ]
  ]
 },
 "react": {
  "name": "React JS",
  "icon": "react",
  "v": "React 18+ \u00b7 JSX",
  "url": "react.dev/reference/react",
  "desc": "Compose interfaces with props, state, effects and reusable hooks.",
  "cards": [
   [
    "Components",
    "Props & JSX",
    "Capitalize component names. Embed JavaScript expressions inside braces.",
    "function Hello({ name = \"Guest\" }) {\n  return <h1>Hello, {name}!</h1>;\n}\nexport default function App() {\n  return <Hello name=\"Ada\" />;\n}\n"
   ],
   [
    "Components",
    "Children",
    "Compose reusable shells by rendering nested content through children.",
    "function Panel({ title, children }) {\n  return <section><h2>{title}</h2>{children}</section>;\n}\nconst view = <Panel title=\"Notes\">Draft</Panel>;\n"
   ],
   [
    "Components",
    "Conditional rendering",
    "Use a ternary for alternatives. A boolean condition avoids rendering a stray zero.",
    "function Inbox({ count }) {\n  return count > 0\n    ? <strong>{count} unread</strong>\n    : <span>All caught up</span>;\n}\n"
   ],
   [
    "Components",
    "Lists & keys",
    "Use a stable ID unique among siblings so state follows each item across reorders.",
    "function List({ rows }) {\n  return <ul>{rows.map(row =>\n    <li key={row.id}>{row.name}</li>\n  )}</ul>;\n}\n"
   ],
   [
    "State",
    "Functional updates",
    "Pass a function when the next value depends on the previous one. Call hooks at component top level.",
    "import { useState } from \"react\";\nfunction Counter() {\n  const [n, setN] = useState(0);\n  return <button onClick={() => setN(v => v + 1)}>\n    {n}\n  </button>;\n}\n"
   ],
   [
    "State",
    "Controlled inputs",
    "Import named hooks from react. Pair value with onChange to keep input and state in sync.",
    "function Search() {\n  const [q, setQ] = useState(\"\");\n  return <input aria-label=\"Search\" value={q}\n    onChange={e => setQ(e.target.value)} />;\n}\n"
   ],
   [
    "State",
    "Immutable updates",
    "Copy each changed level. These setters assume an object and a list held in state.",
    "setUser(u => ({ ...u, name: \"Ada\" }));\nsetRows(rs => [...rs, newRow]);\nsetRows(rs => rs.filter(r => r.id !== id));\nsetRows(rs => rs.map(r =>\n  r.id === id ? { ...r, done: true } : r));\n"
   ],
   [
    "State",
    "Derived values",
    "Calculate from current props during render. No synchronization effect is needed.",
    "function Total({ items }) {\n  const sum = items.reduce((s, i) => s + i.price, 0);\n  return <output>{sum.toFixed(2)}</output>;\n}\n"
   ],
   [
    "Hooks",
    "Refs & focus",
    "Refs persist across renders. Changing current does not trigger a render.",
    "function Editor() {\n  const field = useRef(null);\n  return <>\n    <input ref={field} aria-label=\"Note\" />\n    <button onClick={() => field.current?.focus()}>\n      Edit\n    </button>\n  </>;\n}\n"
   ],
   [
    "Hooks",
    "Effect cleanup",
    "Synchronize with external systems. React runs cleanup before resubscribing and on unmount.",
    "function useTitle(title) {\n  useEffect(() => {\n    const old = document.title;\n    document.title = title;\n    return () => { document.title = old; };\n  }, [title]);\n}\n"
   ],
   [
    "Hooks",
    "Custom timer hook",
    "Use a functional update to avoid capturing stale state. Clear the interval on cleanup.",
    "function useSeconds() {\n  const [n, setN] = useState(0);\n  useEffect(() => {\n    const id = setInterval(() => setN(x => x + 1), 1000);\n    return () => clearInterval(id);\n  }, []);\n  return n;\n}\n"
   ],
   [
    "Hooks",
    "Memoized values",
    "Cache expensive calculations after measuring. Dependencies are compared by identity.",
    "const sorted = useMemo(() =>\n  [...rows].sort((a, b) => a.name.localeCompare(b.name)),\n  [rows]\n);\n"
   ],
   [
    "Patterns",
    "Context",
    "Create context outside components. Consumers read the closest provider.",
    "const Theme = createContext(\"light\");\nfunction Label() {\n  return <span>{useContext(Theme)}</span>;\n}\nconst view = <Theme.Provider value=\"dark\">\n  <Label />\n</Theme.Provider>;\n"
   ],
   [
    "Patterns",
    "Reducer",
    "Keep state transitions pure and dispatch actions from event handlers.",
    "function reducer(n, action) {\n  return action.type === \"reset\" ? 0 : n + action.by;\n}\n// Inside a component\nconst [n, dispatch] = useReducer(reducer, 0);\nconst add = () => dispatch({ type: \"add\", by: 1 });\n"
   ],
   [
    "Patterns",
    "Form submission",
    "Prevent browser navigation when handling submit in JavaScript. Give controls names.",
    "function Save({ onSave }) {\n  return <form onSubmit={e => {\n    e.preventDefault();\n    onSave(new FormData(e.currentTarget).get(\"title\"));\n  }}>\n    <input name=\"title\" aria-label=\"Title\" required />\n    <button>Save</button>\n  </form>;\n}\n"
   ],
   [
    "Patterns",
    "Lazy loading",
    "Declare lazy outside the component. The loaded module should have a default export.",
    "import { lazy, Suspense } from \"react\";\nconst Chart = lazy(() => import(\"./Chart\"));\nfunction Report() {\n  return <Suspense fallback={<p>Loading\u2026</p>}>\n    <Chart />\n  </Suspense>;\n}\n"
   ]
  ]
 },
 "nextjs": {
  "name": "Next.js",
  "icon": "nextdotjs",
  "v": "Next.js 15 \u00b7 App Router",
  "url": "nextjs.org/docs/app",
  "desc": "Map routes to files, split server and client work, and control caching.",
  "cards": [
   [
    "Routing",
    "Project setup",
    "Choose the App Router. Run development and production commands separately.",
    "npx create-next-app@15 demo --app --ts\ncd demo\nnpm run dev\n# Production\nnpm run build\nnpm start\n"
   ],
   [
    "Routing",
    "File conventions",
    "A page exposes a route. Parenthesized groups organize files without changing the URL.",
    "app/layout.tsx              \u2192 root layout\napp/page.tsx                \u2192 /\napp/(shop)/cart/page.tsx    \u2192 /cart\napp/blog/[slug]/page.tsx    \u2192 /blog/hello\napp/docs/[...path]/page.tsx \u2192 /docs/a/b\n"
   ],
   [
    "Routing",
    "Root layout",
    "Include html and body in the root layout. Nested layouts wrap their own route segments.",
    "export default function Root({ children }:\n  { children: React.ReactNode }) {\n  return <html lang=\"en\"><body>\n    {children}\n  </body></html>\n}\n"
   ],
   [
    "Routing",
    "Dynamic segments",
    "In app/blog/[slug]/page.tsx await the route parameters.",
    "type Props = { params: Promise<{ slug: string }> }\nexport default async function Post({ params }: Props) {\n  const { slug } = await params\n  return <article>{slug}</article>\n}\n"
   ],
   [
    "Routing",
    "Internal links",
    "Link enables client navigation. Encode dynamic path segments.",
    "import Link from \"next/link\"\nexport function PostLink({ slug }: { slug: string }) {\n  return <Link href={`/blog/${encodeURIComponent(slug)}`}>\n    Read post\n  </Link>\n}\n"
   ],
   [
    "Rendering",
    "Server components",
    "Pages are server components by default. Keep private environment variables on the server.",
    "export default async function Page() {\n  const res = await fetch(process.env.API_URL!, {\n    cache: \"no-store\"\n  })\n  if (!res.ok) throw new Error(\"Load failed\")\n  return <pre>{JSON.stringify(await res.json())}</pre>\n}\n"
   ],
   [
    "Rendering",
    "Client components",
    "Put the directive before imports for interactive components. Pass serializable props across the boundary.",
    "\"use client\"\nimport { useState } from \"react\"\nexport default function Like() {\n  const [n, set] = useState(0)\n  return <button onClick={() => set(v => v + 1)}>\n    Likes {n}\n  </button>\n}\n"
   ],
   [
    "Rendering",
    "Loading state",
    "A loading.tsx file creates a Suspense fallback for the route segment.",
    "// app/blog/loading.tsx\nexport default function Loading() {\n  return <p role=\"status\">Loading posts\u2026</p>\n}\n"
   ],
   [
    "Rendering",
    "Error boundary",
    "Use a client component in error.tsx. Reset retries the segment.",
    "// app/blog/error.tsx\n\"use client\"\nexport default function Failure({ reset }:\n  { error: Error, reset: () => void }) {\n  return <button onClick={reset}>Try again</button>\n}\n"
   ],
   [
    "Data",
    "Route handler",
    "In app/api/items/route.ts export functions named after HTTP methods.",
    "import type { NextRequest } from \"next/server\"\nexport function GET(req: NextRequest) {\n  const q = req.nextUrl.searchParams.get(\"q\")\n  if (!q) return Response.json([], { status: 400 })\n  return Response.json({ query: q })\n}\n"
   ],
   [
    "Data",
    "Time-based revalidation",
    "Set a cache lifetime in seconds for shared public data. Check the response before use.",
    "const res = await fetch(\"https://example.com/feed\", {\n  next: { revalidate: 300, tags: [\"feed\"] }\n})\nif (!res.ok) throw new Error(\"Feed unavailable\")\n"
   ],
   [
    "Data",
    "Path revalidation",
    "Call from a server function after an authorized write. Refresh the affected page.",
    "\"use server\"\nimport { revalidatePath } from \"next/cache\"\nexport async function refreshPosts() {\n  // Check permissions before exposing this action.\n  revalidatePath(\"/blog\")\n}\n"
   ],
   [
    "Data",
    "Static paths",
    "Prebuild known dynamic segments. Return keys that match folder names.",
    "export function generateStaticParams() {\n  return [\"intro\", \"setup\"].map(slug => ({ slug }))\n}\n"
   ],
   [
    "Utilities",
    "Metadata",
    "Export static metadata from a server page or layout.",
    "import type { Metadata } from \"next\"\nexport const metadata: Metadata = {\n  title: \"Notes\",\n  description: \"Engineering notes and examples\"\n}\n"
   ],
   [
    "Utilities",
    "Optimized images",
    "Put the local file in public. Intrinsic dimensions reserve layout space.",
    "import Image from \"next/image\"\nconst photo = <Image src=\"/lake.jpg\" alt=\"Lake at dawn\"\n  width={960} height={640} sizes=\"100vw\"\n  style={{ width: \"100%\", height: \"auto\" }} />\n"
   ],
   [
    "Utilities",
    "Programmatic navigation",
    "Use next/navigation in an App Router client component. Push adds a history entry.",
    "\"use client\"\nimport { useRouter } from \"next/navigation\"\nexport default function BackHome() {\n  const router = useRouter()\n  return <button onClick={() => router.push(\"/\")}>Home</button>\n}\n"
   ]
  ]
 },
 "tailwind": {
  "name": "Tailwind CSS",
  "icon": "tailwindcss",
  "v": "Tailwind CSS v4",
  "url": "tailwindcss.com/docs",
  "desc": "Combine utilities for layout, type, responsive states and custom themes.",
  "cards": [
   [
    "Setup",
    "CLI build",
    "Put the import below in input.css. Link output.css from your HTML.",
    "npm install tailwindcss @tailwindcss/cli\nnpx @tailwindcss/cli -i input.css -o output.css --watch\n"
   ],
   [
    "Setup",
    "Theme variables",
    "Theme namespaces generate utilities such as bg-ink and font-display.",
    "@import \"tailwindcss\";\n@theme {\n  --color-ink: #101010;\n  --font-display: \"Space Grotesk\", sans-serif;\n}\n"
   ],
   [
    "Setup",
    "Conditional classes",
    "Keep complete class names in source so the scanner can detect them.",
    "const variants = {\n  dark: \"bg-black text-white\",\n  light: \"bg-white text-black\"\n}\n<button className={variants[mode]}>Save</button>\n"
   ],
   [
    "Layout",
    "Spacing scale",
    "On the default scale 4 equals 1rem. Use x for horizontal and y for vertical spacing.",
    "<main class=\"mx-auto max-w-5xl px-4 py-8\">\n  <p class=\"mb-2\">Centered container</p>\n</main>\n"
   ],
   [
    "Layout",
    "Flex alignment",
    "Push actions to opposite edges. Gap works across wrapped lines.",
    "<nav class=\"flex flex-wrap items-center justify-between gap-4\">\n  <a href=\"/\">Home</a>\n  <button>Menu</button>\n</nav>\n"
   ],
   [
    "Layout",
    "Responsive grid",
    "Unprefixed styles apply everywhere. sm starts at 40rem and lg at 64rem by default.",
    "<div class=\"grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3\">\n  <article>One</article>\n  <article>Two</article>\n</div>\n"
   ],
   [
    "Layout",
    "Position & stacking",
    "Anchor the badge to a relative parent. Inset utilities use the spacing scale.",
    "<div class=\"relative\">\n  <img class=\"aspect-video w-full object-cover\" src=\"/a.jpg\" alt=\"Lake\">\n  <span class=\"absolute top-2 right-2 z-10 bg-white\">New</span>\n</div>\n"
   ],
   [
    "Layout",
    "Container queries",
    "An @md variant responds to its named or nearest container width.",
    "<div class=\"@container\">\n  <section class=\"flex flex-col @md:flex-row\">Content</section>\n</div>\n"
   ],
   [
    "Style",
    "Typography",
    "Combine size, weight, tracking and line height. Limit long copy with max-w-prose.",
    "<h1 class=\"text-4xl leading-tight font-bold tracking-tight\">Notes</h1>\n<p class=\"max-w-prose text-sm leading-6 text-neutral-600\">Body</p>\n"
   ],
   [
    "Style",
    "Borders & opacity",
    "A slash applies alpha to a color. Rounded corners and shadows use separate scales.",
    "<div class=\"rounded-xl border border-white/20 bg-black p-6 text-white shadow-lg\">\n  Panel\n</div>\n"
   ],
   [
    "Style",
    "Arbitrary values",
    "Brackets accept custom values. Underscores represent spaces in track definitions.",
    "<div class=\"grid grid-cols-[14rem_1fr] gap-[18px]\">\n  <aside>Index</aside><main>Content</main>\n</div>\n"
   ],
   [
    "Style",
    "Dark mode",
    "By default dark follows system preference. Override the variant for a manual ancestor class.",
    "/* In your stylesheet */\n@custom-variant dark (&:where(.dark, .dark *));\n/* HTML class list */\n /* bg-white text-black dark:bg-black dark:text-white */\n"
   ],
   [
    "States",
    "Interaction",
    "Pair hover styling with keyboard focus and an actual disabled attribute when unavailable.",
    "<button class=\"bg-black px-4 py-2 text-white hover:bg-neutral-800\n  focus-visible:outline-2 focus-visible:outline-offset-4 disabled:opacity-50\">\n  Save\n</button>\n"
   ],
   [
    "States",
    "Group hover",
    "A child can respond to a parent link being hovered or focused.",
    "<a class=\"group\" href=\"/notes\">\n  Notes <span class=\"group-hover:underline group-focus:underline\">Open</span>\n</a>\n"
   ],
   [
    "States",
    "Peer validation",
    "Place the peer before its sibling. The browser validates the email input.",
    "<label>Email\n  <input class=\"peer\" type=\"email\">\n  <span class=\"hidden peer-invalid:block\">Check the address</span>\n</label>\n"
   ],
   [
    "States",
    "Motion preferences",
    "Only animate when the user permits motion. Keep the text available to screen readers.",
    "<div role=\"status\">\n  <span class=\"block size-5 rounded-full border-2 border-t-transparent motion-safe:animate-spin\"></span>\n  <span class=\"sr-only\">Loading</span>\n</div>\n"
   ]
  ]
 },
 "cpp": {
  "name": "C++",
  "icon": "cplusplus",
  "v": "C++20",
  "url": "en.cppreference.com/w/cpp/",
  "desc": "Compile programs, choose containers and manage object lifetimes.",
  "cards": [
   [
    "Basics",
    "Compile & run",
    "Use a C++20 compiler. Warnings help identify unintended conversions and unused variables.",
    "g++ -std=c++20 -Wall -Wextra -Wpedantic main.cpp -o demo\n./demo\n"
   ],
   [
    "Basics",
    "Program structure",
    "Place later statements inside main and move their includes above it.",
    "#include <iostream>\n#include <string>\nint main() {\n    std::string name;\n    if (std::getline(std::cin, name))\n        std::cout << \"Hi \" << name << '\\n';\n}\n"
   ],
   [
    "Basics",
    "Initialization & casts",
    "Brace initialization rejects narrowing. Cast before dividing to keep the fraction.",
    "constexpr int size{8};\nauto half = 5 / 2; // 2\ndouble ratio = static_cast<double>(5) / 2; // 2.5\n"
   ],
   [
    "Basics",
    "References & pointers",
    "A reference aliases an object. A pointer can be null. Check before dereferencing.",
    "int n{5};\nint& ref = n;\nref += 1;\nint* p = &n;\nif (p) *p += 1; // n is 7\n"
   ],
   [
    "Basics",
    "Functions & const",
    "Pass large read-only objects by const reference. Define functions outside main.",
    "#include <string>\nbool empty(const std::string& text) {\n    return text.empty();\n}\n"
   ],
   [
    "Containers",
    "Vector",
    "Dynamic contiguous storage. at checks bounds. Growth may invalidate references.",
    "#include <vector>\nstd::vector<int> v{1, 2};\nv.reserve(10);\nv.push_back(3);\nfor (auto& x : v) x *= 2;\nint last = v.at(2); // 6\n"
   ],
   [
    "Containers",
    "Array & span",
    "An array owns fixed-size storage. A span borrows it and must not outlive it.",
    "#include <array>\n#include <span>\nstd::array<int, 3> a{4, 5, 6};\nstd::span<int> view{a};\nview[0] = 9; // a[0] is 9\n"
   ],
   [
    "Containers",
    "Hash maps",
    "Subscript inserts missing keys. Use contains or find for read-only lookups.",
    "#include <unordered_map>\n#include <string>\nstd::unordered_map<std::string, int> freq;\nfor (auto word : {\"a\", \"b\", \"a\"}) ++freq[word];\nbool found = freq.contains(\"a\");\n"
   ],
   [
    "Containers",
    "Ordered sets",
    "Keys stay sorted and unique. lower_bound finds the first key at least as large.",
    "#include <set>\nstd::set<int> ids{7, 2, 7, 5};\nauto it = ids.lower_bound(4);\nif (it != ids.end()) {\n    int next = *it; // 5\n}\n"
   ],
   [
    "Algorithms",
    "Sort & search",
    "Binary search requires matching sort order. Ranges algorithms accept whole containers.",
    "#include <algorithm>\n#include <vector>\nstd::vector<int> v{4, 1, 3};\nstd::ranges::sort(v);\nbool has = std::ranges::binary_search(v, 3);\n"
   ],
   [
    "Algorithms",
    "Lambdas & erase",
    "Capture the threshold by value. erase_if removes matching elements in place.",
    "#include <vector>\nstd::vector<int> v{1, 4, 8};\nint limit = 5;\nstd::erase_if(v, [limit](int x) { return x < limit; });\n// v contains 8\n"
   ],
   [
    "Algorithms",
    "Accumulate",
    "The initial value determines the accumulator type. Use 0LL for a long long sum.",
    "#include <numeric>\n#include <vector>\nstd::vector<int> v{1, 2, 3};\nauto total = std::accumulate(v.begin(), v.end(), 0LL);\n"
   ],
   [
    "Lifetime",
    "Unique ownership",
    "Move the smart pointer to transfer ownership. The destination releases storage on destruction.",
    "#include <memory>\n#include <utility>\nauto a = std::make_unique<int>(42);\nauto b = std::move(a); // a is now null\n"
   ],
   [
    "Lifetime",
    "Optional results",
    "Represent absence explicitly. Use value_or for a fallback.",
    "#include <optional>\nstd::optional<int> result;\nint first = result.value_or(-1);\nresult = 42;\nif (result) ++(*result);\n"
   ],
   [
    "Lifetime",
    "Classes & constructors",
    "Initialize members in declaration order. A const method can be called on const objects.",
    "class Point {\n    int x_, y_;\npublic:\n    Point(int x, int y) : x_{x}, y_{y} {}\n    int x() const { return x_; }\n};\n"
   ],
   [
    "Lifetime",
    "File streams",
    "The stream closes on scope exit. Test the read operation directly to avoid stale lines.",
    "#include <fstream>\n#include <iostream>\n#include <string>\nstd::ifstream file{\"notes.txt\"};\nstd::string line;\nwhile (std::getline(file, line))\n    std::cout << line << '\\n';\n"
   ]
  ]
 }
}