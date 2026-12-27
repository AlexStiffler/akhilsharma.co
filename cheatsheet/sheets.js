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
   ],
   [
    "Shortcuts",
    "Swap without a temporary",
    "Both values are evaluated before assignment.",
    "a, b = 1, 2\na, b = b, a"
   ],
   [
    "Shortcuts",
    "Split a path",
    "Use pathlib so platform separators are handled for you.",
    "from pathlib import Path\np = Path(\"reports/april.csv\")\nprint(p.stem, p.suffix)"
   ],
   [
    "Shortcuts",
    "First match",
    "Give next a fallback to avoid StopIteration on an empty stream.",
    "ids = [0, 0, 7]\nfirst = next((i for i in ids if i), None)"
   ],
   [
    "Shortcuts",
    "Quick debugger",
    "At the prompt use n for next, s for step, p for print and c for continue.",
    "amount = 12\nbreakpoint()  # p amount"
   ],
   [
    "Shortcuts",
    "Time an expression",
    "Run in a terminal. Compare identical inputs over repeated runs.",
    "python -m timeit \"sum(range(1000))\""
   ],
   [
    "Shortcuts",
    "Inspect an API",
    "Look up the signature and documentation without leaving the REPL.",
    "help(str.partition)\nprint(dir(str))"
   ],
   [
    "Real projects",
    "Count log levels",
    "Counter ranks repeated labels. Ignore blank lines before indexing.",
    "from collections import Counter\nlines = [\"WARN slow\", \"INFO ok\", \"WARN late\"]\nprint(Counter(s.split()[0] for s in lines if s).most_common(1))"
   ],
   [
    "Real projects",
    "Import CSV records",
    "Use newline handling from the csv module so quoted fields can span lines.",
    "import csv\nwith open(\"users.csv\", newline=\"\", encoding=\"utf-8-sig\") as f:\n    for row in csv.DictReader(f):\n        print(row[\"email\"].strip())"
   ],
   [
    "Real projects",
    "Group orders",
    "A default factory creates a fresh list for every new customer.",
    "from collections import defaultdict\norders = defaultdict(list)\nfor customer, sku in [(1,\"A\"), (1,\"B\")]:\n    orders[customer].append(sku)"
   ],
   [
    "Real projects",
    "Read environment settings",
    "Use a default for optional settings and fail early on invalid integers.",
    "import os\nport = int(os.getenv(\"PORT\", \"8080\"))\nif not 1 <= port <= 65535:\n    raise ValueError(\"Invalid port\")"
   ],
   [
    "Real projects",
    "Query SQLite",
    "Bind values with placeholders. Closing handles the connection lifetime explicitly.",
    "import sqlite3\nfrom contextlib import closing\nwith closing(sqlite3.connect(\"shop.db\")) as db:\n    sql = \"SELECT id FROM orders WHERE status = ?\"\n    print(db.execute(sql, (\"paid\",)).fetchall())"
   ],
   [
    "Real projects",
    "Test a failure",
    "Capture the expected exception so an unexpected success fails the test.",
    "import unittest\nclass ParseTest(unittest.TestCase):\n    def test_invalid(self):\n        with self.assertRaises(ValueError):\n            int(\"abc\")\n# python -m unittest"
   ],
   [
    "Advanced",
    "Cache expensive calls",
    "Bound the cache for long-running processes. Arguments must be hashable.",
    "from functools import lru_cache\n@lru_cache(maxsize=128)\ndef fib(n):\n    return n if n < 2 else fib(n-1) + fib(n-2)"
   ],
   [
    "Advanced",
    "Context managers",
    "Finally runs even if the caller raises inside the with block.",
    "from contextlib import contextmanager\n@contextmanager\ndef trace(name):\n    print(\"start\", name)\n    try: yield\n    finally: print(\"end\", name)"
   ],
   [
    "Advanced",
    "Structured concurrency",
    "In an async function, exiting the group joins tasks. A failing task cancels its siblings.",
    "import asyncio\nasync def batch(urls, fetch):\n    async with asyncio.TaskGroup() as group:\n        jobs = [group.create_task(fetch(u)) for u in urls]\n    return [job.result() for job in jobs]"
   ],
   [
    "Advanced",
    "Destructure API events",
    "Match only the fields you need. A guard can further restrict a case.",
    "def route(event):\n    match event:\n        case {\"type\": \"buy\", \"qty\": int(n)} if n > 0:\n            return n\n        case _: return 0"
   ],
   [
    "Advanced",
    "Bound a history buffer",
    "A full deque automatically evicts the oldest item on append.",
    "from collections import deque\nrecent = deque(maxlen=3)\nrecent.extend(range(10))\nprint(list(recent))  # [7, 8, 9]"
   ],
   [
    "Advanced",
    "Decorators",
    "Preserve the original function name and docstring with wraps.",
    "from functools import wraps\ndef logged(fn):\n    @wraps(fn)\n    def call(*a, **kw):\n        print(fn.__name__)\n        return fn(*a, **kw)\n    return call"
   ],
   [
    "Common mistakes",
    "Shared defaults",
    "A list default survives across calls. Allocate it inside the function.",
    "def add(x, items=None):\n    if items is None: items = []\n    items.append(x)\n    return items"
   ],
   [
    "Common mistakes",
    "Aliased matrix rows",
    "Repeating one list shares every row. Build each independently.",
    "grid = [[0]*3 for _ in range(3)]\ngrid[0][0] = 1\nassert grid[1][0] == 0"
   ],
   [
    "Common mistakes",
    "Float equality",
    "Choose tolerances appropriate to your measurement scale.",
    "from math import isclose\nassert isclose(0.1 + 0.2, 0.3)"
   ],
   [
    "Common mistakes",
    "Late binding",
    "Loop closures read the final variable unless you capture each value.",
    "jobs = [lambda i=i: i for i in range(3)]\nprint([f() for f in jobs])  # [0, 1, 2]"
   ],
   [
    "Common mistakes",
    "Removing while iterating",
    "Filtering into a slice preserves the list identity without skipping adjacent items.",
    "a = [0, 0, 1]\na[:] = [x for x in a if x]"
   ],
   [
    "Common mistakes",
    "Naive timestamps",
    "Attach a time zone at creation. Convert to local time for display.",
    "from datetime import datetime, timezone\nnow = datetime.now(timezone.utc)\nprint(now.isoformat())"
   ]
  ]
 },
 "gcp": {
  "name": "GCP",
  "icon": "googlecloud",
  "v": "Google Cloud CLI · Bash",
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
   ],
   [
    "Shortcuts",
    "Switch contexts",
    "Keep a separate named CLI configuration for each environment. Set its account and project after creation.",
    "gcloud config configurations create sandbox\ngcloud config set project \"$PROJECT\""
   ],
   [
    "Shortcuts",
    "Show active account",
    "Verify the identity before making changes in a shared terminal.",
    "gcloud auth list --filter=status:ACTIVE --format='value(account)'"
   ],
   [
    "Shortcuts",
    "Find a command",
    "Use the built-in reference to discover options without executing a deployment.",
    "gcloud help -- run deploy\ngcloud run deploy --help"
   ],
   [
    "Shortcuts",
    "Capture a project number",
    "Service identities often use the numeric identifier instead of the project ID.",
    "NUMBER=$(gcloud projects describe \"$PROJECT\" --format='value(projectNumber)')\necho \"$NUMBER\""
   ],
   [
    "Shortcuts",
    "Default region",
    "Set a Cloud Run default in the current configuration. Compute has separate settings.",
    "gcloud config set run/region \"$REGION\""
   ],
   [
    "Shortcuts",
    "Export inventory",
    "JSON preserves nested labels and arrays for scripts.",
    "gcloud compute instances list --format=json > inventory.json"
   ],
   [
    "Real projects",
    "Track a failed build",
    "List recent builds and use the failed build ID to inspect output. Match its region.",
    "gcloud builds list --region=\"$REGION\" --limit=5\ngcloud builds log BUILD_ID --region=\"$REGION\""
   ],
   [
    "Real projects",
    "Locate an image",
    "Check tags and digests before selecting a release from Artifact Registry.",
    "gcloud artifacts docker images list \"$REGION-docker.pkg.dev/$PROJECT/apps\" --include-tags"
   ],
   [
    "Real projects",
    "Trace slow requests",
    "Filter by recorded HTTP latency. Inspect recent paths before changing service capacity.",
    "gcloud logging read 'resource.type=\"cloud_run_revision\" AND httpRequest.latency>\"2s\"' --limit=10 --format='table(timestamp,httpRequest.requestUrl,httpRequest.latency)'"
   ],
   [
    "Real projects",
    "Inspect database backups",
    "Review completed Cloud SQL backups and their start times before maintenance.",
    "gcloud sql backups list --instance=demo --limit=5"
   ],
   [
    "Real projects",
    "Validate an upload",
    "Compare the CRC32C value printed for both files. Object metadata also shows the generation.",
    "gcloud storage hash report.csv\ngcloud storage objects describe \"$BUCKET/report.csv\""
   ],
   [
    "Real projects",
    "Review a scheduled job",
    "Check time zone and retry configuration to diagnose duplicate jobs.",
    "gcloud scheduler jobs describe daily --location=\"$REGION\" --format='yaml(schedule,timeZone,retryConfig,state)'"
   ],
   [
    "Advanced",
    "Check service identity",
    "Distinguish the runtime service account from the person deploying the revision.",
    "gcloud run services describe demo --region=\"$REGION\" --format='value(spec.template.spec.serviceAccountName)'"
   ],
   [
    "Advanced",
    "Stage a revision",
    "Deploy a tested image under a tag with no regular traffic. Tagged URLs can still receive requests and incur costs.",
    "gcloud run deploy demo --image=\"$IMAGE\" --region=\"$REGION\" --no-traffic --tag=candidate"
   ],
   [
    "Advanced",
    "Canary traffic",
    "This changes live routing. Substitute two verified revision names and monitor failures during rollout.",
    "gcloud run services update-traffic demo --region=\"$REGION\" --to-revisions=\"$STABLE=95,$CANDIDATE=5\""
   ],
   [
    "Advanced",
    "Restore traffic",
    "Send all normal traffic back to a known working revision. Database changes persist.",
    "gcloud run services update-traffic demo --region=\"$REGION\" --to-revisions=\"$STABLE=100\""
   ],
   [
    "Advanced",
    "Bound query costs",
    "Set a maximum billable byte count for an on-demand BigQuery job. The query fails above this estimate.",
    "bq query --use_legacy_sql=false --maximum_bytes_billed=100000000 'SELECT COUNT(*) FROM sales.orders'"
   ],
   [
    "Advanced",
    "Inspect cluster scaling",
    "Compare current capacity with autoscaling bounds for one regional node pool.",
    "gcloud container node-pools describe default-pool --cluster=demo --region=\"$REGION\" --format='yaml(autoscaling,config.machineType)'"
   ],
   [
    "Common mistakes",
    "Wrong project",
    "Override the active project explicitly in automation. Setup variables are Bash values.",
    "gcloud run services list --project=\"$PROJECT\" --region=\"$REGION\""
   ],
   [
    "Common mistakes",
    "Wrong location",
    "A regional flag cannot identify a zonal VM. Discover its zone first.",
    "gcloud compute instances list --filter='name=demo' --format='value(zone.basename())'"
   ],
   [
    "Common mistakes",
    "Bucket visibility",
    "A bucket policy alone omits inherited project grants. Review both levels.",
    "gcloud storage buckets get-iam-policy \"$BUCKET\"\ngcloud projects get-iam-policy \"$PROJECT\""
   ],
   [
    "Common mistakes",
    "Missing secret version",
    "Check version state before blaming application code. This lists metadata only.",
    "gcloud secrets versions list db-password --filter='state=ENABLED'"
   ],
   [
    "Common mistakes",
    "Duplicate deliveries",
    "A retried Pub/Sub message can arrive twice. Store the event ID and business change in one transaction.",
    "# Consumer pseudocode\nBEGIN\n  if insert_unique(event_id): apply_change()\nCOMMIT\nack(message)"
   ],
   [
    "Common mistakes",
    "Dataset mismatch",
    "Query jobs and referenced datasets must have compatible locations. Inspect before choosing a job location.",
    "bq show --format=prettyjson \"$PROJECT:sales\""
   ]
  ]
 },
 "javascript": {
  "name": "JavaScript",
  "icon": "javascript",
  "v": "ES2022+ · Browser",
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
   ],
   [
    "Shortcuts",
    "Object entries",
    "Transform configuration pairs and rebuild an object.",
    "const env = { port: 80 };\nObject.fromEntries(Object.entries(env).map(([k,v]) => [k,String(v)]));"
   ],
   [
    "Shortcuts",
    "Remove duplicates",
    "A Set keeps insertion order. Object values compare by reference.",
    "const clean = [...new Set([\"x\",\"y\",\"x\"])];"
   ],
   [
    "Shortcuts",
    "Flatten results",
    "Return an empty array to omit a result or several values to expand it.",
    "const words = [\"a b\",\"c\"].flatMap(s => s.split(\" \"));"
   ],
   [
    "Shortcuts",
    "Initialize a bucket",
    "Nullish assignment preserves an existing empty array.",
    "const byId = Object.create(null);\n(byId[\"a\"] ??= []).push(7);"
   ],
   [
    "Shortcuts",
    "Inspect data",
    "In browser DevTools display only relevant columns.",
    "console.table([{id:7, status:\"paid\"}], [\"status\"]);"
   ],
   [
    "Shortcuts",
    "Pause execution",
    "Open DevTools. In Chrome use F10 to step over and F8 to resume.",
    "const result = 7;\ndebugger;"
   ],
   [
    "Real projects",
    "Format a price",
    "Keep integer cents in storage and format at the boundary.",
    "const usd = new Intl.NumberFormat(\"en-US\", {style:\"currency\",currency:\"USD\"});\nusd.format(1599 / 100); // $15.99"
   ],
   [
    "Real projects",
    "Build a search URL",
    "Let URLSearchParams escape spaces and literal ampersands.",
    "const u = new URL(\"/search\", location.origin);\nu.searchParams.set(\"q\", \"tea & coffee\");\nconsole.log(u.href);"
   ],
   [
    "Real projects",
    "Debounce input",
    "Reset a single timer on each keystroke. Read the value before the delay.",
    "let timer;\ndocument.querySelector(\"input\").oninput = e => {\n  const q = e.target.value;\n  clearTimeout(timer);\n  timer = setTimeout(() => console.log(q), 250);\n};"
   ],
   [
    "Real projects",
    "Collect repeated fields",
    "Converting directly to an object would discard duplicate names.",
    "const form = document.querySelector(\"form\");\nconst tags = new FormData(form).getAll(\"tag\");"
   ],
   [
    "Real projects",
    "Render a batch",
    "Assemble nodes off the page then replace the list once.",
    "const nodes = [\"Tea\",\"Milk\"].map(text => {\n  const li = document.createElement(\"li\");\n  li.textContent = text; return li;\n});\ndocument.querySelector(\"ul\").replaceChildren(...nodes);"
   ],
   [
    "Real projects",
    "Observe visibility",
    "Load an image when it enters the viewport. Stop observing after the first load.",
    "const io = new IntersectionObserver(entries => {\n  for (const e of entries) if (e.isIntersecting) {\n    e.target.src = e.target.dataset.src;\n    io.unobserve(e.target);\n  }\n});\ndocument.querySelectorAll(\"img[data-src]\").forEach(i => io.observe(i));"
   ],
   [
    "Advanced",
    "Partial success",
    "Keep failures alongside results for independent tasks in a module.",
    "const outcomes = await Promise.allSettled([fetch(\"/a\"),fetch(\"/b\")]);\nfor (const r of outcomes) console.log(r.status);"
   ],
   [
    "Advanced",
    "Async pagination",
    "Request each page only when the consumer asks for more items.",
    "async function* pages(url, load) {\n  while (url) {\n    const page = await load(url);\n    yield* page.items;\n    url = page.next;\n  }\n}"
   ],
   [
    "Advanced",
    "Microtask order",
    "Synchronous code runs before queued microtasks, then timer callbacks can run.",
    "setTimeout(() => console.log(3), 0);\nqueueMicrotask(() => console.log(2));\nconsole.log(1);"
   ],
   [
    "Advanced",
    "Private fields",
    "A class can protect its own invariants with private state.",
    "class Counter {\n  #count = 0;\n  next() { return ++this.#count; }\n}"
   ],
   [
    "Advanced",
    "Weak metadata",
    "A WeakMap lets a DOM node be collected when other references disappear.",
    "const state = new WeakMap();\nstate.set(document.body, {seen:true});"
   ],
   [
    "Advanced",
    "Cleanup as a group",
    "Attach multiple listeners to one signal and abort on teardown.",
    "const c = new AbortController();\nwindow.addEventListener(\"resize\", () => console.log(innerWidth), {signal:c.signal});\n// On teardown\nc.abort();"
   ],
   [
    "Common mistakes",
    "Async forEach",
    "forEach ignores returned promises. Await a loop for sequential work.",
    "async function saveAll(rows, save) {\n  for (const row of rows) await save(row);\n}"
   ],
   [
    "Common mistakes",
    "Shared nested arrays",
    "fill repeats a reference. Use a factory to allocate distinct rows.",
    "const grid = Array.from({length:3}, () => Array(3).fill(0));"
   ],
   [
    "Common mistakes",
    "Lost receiver",
    "Passing a method by itself can lose this. Bind the original object.",
    "const user = {name:\"Jo\", read(){ return this.name; }};\nconst read = user.read.bind(user);"
   ],
   [
    "Common mistakes",
    "Deep copying",
    "Spread leaves nested objects shared. Use structuredClone for supported data types.",
    "const a = {tags:[\"x\"]};\nconst b = structuredClone(a);\nb.tags.push(\"y\");"
   ],
   [
    "Common mistakes",
    "Falsy defaults",
    "The OR operator replaces legitimate zero values. Use nullish coalescing.",
    "const limit = 0;\nconsole.log(limit ?? 10); // 0"
   ],
   [
    "Common mistakes",
    "Invalid numbers",
    "Check the converted number and reject blank strings separately.",
    "function valid(s) {\n  return s.trim() !== \"\" && Number.isFinite(Number(s));\n}"
   ]
  ]
 },
 "dotnet": {
  "name": ".NET",
  "icon": "dotnet",
  "v": ".NET 8+ · C# 12",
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
   ],
   [
    "Shortcuts",
    "Find templates",
    "Filter by language to discover installed project templates.",
    "dotnet new list --language C#"
   ],
   [
    "Shortcuts",
    "Watch edits",
    "Run from the app folder. Unsupported hot reload edits may trigger a restart.",
    "dotnet watch run"
   ],
   [
    "Shortcuts",
    "Run one test suite",
    "Use a partial fully qualified name to narrow a large test run.",
    "dotnet test --filter \"FullyQualifiedName\nOrderTests\""
   ],
   [
    "Shortcuts",
    "Check formatting",
    "Use in CI to flag changes without rewriting tracked files.",
    "dotnet format --verify-no-changes"
   ],
   [
    "Shortcuts",
    "Slice from the end",
    "The upper bound is exclusive and ^1 selects the last element.",
    "string code = \"INV-0123\";\nConsole.WriteLine(code[^4..]);"
   ],
   [
    "Shortcuts",
    "Guard a parameter",
    "Throw early and preserve the parameter name for diagnostics.",
    "static int Length(string value) {\n    ArgumentNullException.ThrowIfNull(value);\n    return value.Length;\n}"
   ],
   [
    "Real projects",
    "Parse a CSV amount",
    "Use an explicit culture for a machine-generated decimal field.",
    "using System.Globalization;\nvar amount = decimal.Parse(\"19.99\", CultureInfo.InvariantCulture);"
   ],
   [
    "Real projects",
    "Read settings",
    "In a web project override Mail:Host using the Mail__Host environment variable.",
    "var host = builder.Configuration[\"Mail:Host\"]\n    ?? throw new InvalidOperationException(\"Missing mail host\");"
   ],
   [
    "Real projects",
    "Structured logs",
    "Use named placeholders so log providers can index fields. Keep sensitive values out.",
    "app.Logger.LogInformation(\"Processed {Count} orders in {Ms} ms\", 12, 45);"
   ],
   [
    "Real projects",
    "Stream a large file",
    "Read lines lazily and stop after the first ten matching failures.",
    "var errors = File.ReadLines(\"app.log\")\n    .Where(s => s.StartsWith(\"ERROR\", StringComparison.Ordinal))\n    .Take(10);\nforeach (var line in errors) Console.WriteLine(line);"
   ],
   [
    "Real projects",
    "Paginate a list",
    "Validate page sizes and use a unique sort order so results are stable.",
    "int page = 2, size = 20;\nvar ids = Enumerable.Range(1, 100).OrderBy(i => i)\n    .Skip((page - 1) * size).Take(size).ToList();"
   ],
   [
    "Real projects",
    "Health endpoint",
    "Register checks before Build. The default endpoint reports app liveness only.",
    "builder.Services.AddHealthChecks();\n// After Build\napp.MapHealthChecks(\"/health\");"
   ],
   [
    "Advanced",
    "Bound parallel calls",
    "Limit active operations to protect the downstream service.",
    "await Parallel.ForEachAsync(Enumerable.Range(1,100),\n    new ParallelOptions { MaxDegreeOfParallelism = 4 },\n    async (i, ct) => await Task.Delay(i, ct));"
   ],
   [
    "Advanced",
    "Async streams",
    "Yield records as they arrive and consume with await foreach.",
    "static async IAsyncEnumerable<int> Read() {\n    for (int i=0; i<3; i++) {\n        await Task.Delay(10); yield return i;\n    }\n}\nawait foreach (var i in Read()) Console.WriteLine(i);"
   ],
   [
    "Advanced",
    "Span parsing",
    "Borrow a slice of a string without allocating a substring. Keep the span in synchronous code.",
    "static int ParseId(string text) => int.Parse(text.AsSpan(4));\nConsole.WriteLine(ParseId(\"INV-0042\"));"
   ],
   [
    "Advanced",
    "Generic constraints",
    "Require the comparison operation at compile time.",
    "static T Max<T>(T a, T b) where T : IComparable<T>\n    => a.CompareTo(b) >= 0 ? a : b;"
   ],
   [
    "Advanced",
    "Immutable projections",
    "Project to anonymous objects before serialization to control the response fields.",
    "var rows = new[] { new { Id=1, Internal=true } };\nvar dto = rows.Select(r => new { r.Id }).ToArray();"
   ],
   [
    "Advanced",
    "Background queues",
    "A bounded channel applies backpressure when a producer outpaces its reader.",
    "using System.Threading.Channels;\nvar q = Channel.CreateBounded<int>(10);\nawait q.Writer.WriteAsync(1);\nq.Writer.Complete();\nawait foreach (var x in q.Reader.ReadAllAsync()) Console.WriteLine(x);"
   ],
   [
    "Common mistakes",
    "Blocking on tasks",
    "Result and Wait can block request threads. Propagate async through the call chain.",
    "static async Task<string> ReadAsync(string path) =>\n    await File.ReadAllTextAsync(path);"
   ],
   [
    "Common mistakes",
    "Multiple enumeration",
    "Materialize a costly query once if it must be reused and fits in memory.",
    "var snapshot = File.ReadLines(\"app.log\").ToList();\nConsole.WriteLine(snapshot.Count);"
   ],
   [
    "Common mistakes",
    "Case-sensitive keys",
    "Choose a comparer for identifiers instead of lowercasing in the current culture.",
    "var headers = new Dictionary<string,string>(StringComparer.OrdinalIgnoreCase);"
   ],
   [
    "Common mistakes",
    "Rethrow correctly",
    "A bare throw preserves the original exception stack.",
    "try { File.ReadAllText(\"app.txt\"); }\ncatch (IOException e) { Console.Error.WriteLine(e.Message); throw; }"
   ],
   [
    "Common mistakes",
    "Duplicate keys",
    "ToDictionary throws on duplicate keys. Group first when duplicates are valid.",
    "var byLength = new[]{\"hi\",\"ok\"}.ToLookup(s => s.Length);\nConsole.WriteLine(byLength[2].Count());"
   ],
   [
    "Common mistakes",
    "Time zones",
    "Use an offset-aware timestamp for stored instants. The O format supports round trips.",
    "Console.WriteLine(DateTimeOffset.UtcNow.ToString(\"O\"));"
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
   ],
   [
    "Shortcuts",
    "Inset shorthand",
    "Pin an overlay to all four edges of a positioned parent.",
    ".overlay { position: absolute; inset: 0; }"
   ],
   [
    "Shortcuts",
    "Logical spacing",
    "Use inline and block axes to support right-to-left layouts.",
    ".row { padding-inline: 1rem; margin-block: 2rem; }"
   ],
   [
    "Shortcuts",
    "Flex shorthand",
    "Grow and shrink equally from a zero basis.",
    ".row > * { flex: 1 1 0; }"
   ],
   [
    "Shortcuts",
    "Center a column",
    "Auto inline margins split remaining space.",
    "article { max-inline-size: 68ch; margin-inline: auto; }"
   ],
   [
    "Shortcuts",
    "Grid span",
    "Make a heading cover every explicit track.",
    ".heading { grid-column: 1 / -1; }"
   ],
   [
    "Shortcuts",
    "Selective reset",
    "Remove the default bullet and indentation of a custom menu.",
    "nav ul { list-style: none; padding: 0; margin: 0; }"
   ],
   [
    "Real projects",
    "Sticky footer",
    "Let main absorb spare viewport height on short pages.",
    "body { display:grid; min-height:100dvh; grid-template-rows:auto 1fr auto; }"
   ],
   [
    "Real projects",
    "Scroll a table",
    "Put a wide table in a wrapper so only the table scrolls.",
    ".table-wrap { overflow-x:auto; }\ntable { min-width:42rem; border-collapse:collapse; }"
   ],
   [
    "Real projects",
    "Anchor offsets",
    "Prevent internal links from landing underneath a fixed header.",
    ":target { scroll-margin-top: 5rem; }"
   ],
   [
    "Real projects",
    "Print invoices",
    "Remove controls and discourage page breaks inside line items.",
    "@media print {\n  nav, button { display:none; }\n  tr { break-inside:avoid; }\n}"
   ],
   [
    "Real projects",
    "Form feedback",
    "Wait for interaction before displaying invalid field styling. Include a text error too.",
    "input:user-invalid { border:2px dashed currentColor; }"
   ],
   [
    "Real projects",
    "Dark controls",
    "Use the browser palette for form widgets and scrollbars.",
    ":root { color-scheme: light dark; }\n.night { color-scheme: dark; }"
   ],
   [
    "Advanced",
    "Subgrid",
    "Have a nested grid share three row tracks with sibling cards.",
    ".cards { display:grid; grid-template-columns:repeat(2,1fr); }\n.card { display:grid; grid-row:span 3; grid-template-rows:subgrid; }"
   ],
   [
    "Advanced",
    "Feature queries",
    "Provide a baseline before enabling a supported enhancement.",
    ".panel { background:#222; }\n@supports (backdrop-filter: blur(8px)) {\n .panel { background:#222b; backdrop-filter:blur(8px); }\n}"
   ],
   [
    "Advanced",
    "Scroll snapping",
    "Use proximity to preserve free scrolling between items.",
    ".rail { display:flex; overflow:auto; scroll-snap-type:x proximity; }\n.rail > * { flex:none; scroll-snap-align:start; }"
   ],
   [
    "Advanced",
    "Typed variables",
    "Register an angle so transitions can interpolate numeric values.",
    "@property --phase { syntax:\"<angle>\"; inherits:false; initial-value:0deg; }\n.dial { transform:rotate(var(--phase)); transition:--phase .2s; }\n.dial:hover { --phase:45deg; }"
   ],
   [
    "Advanced",
    "Rendering long lists",
    "Reserve estimated space for sections the browser can skip offscreen.",
    ".chapter { content-visibility:auto; contain-intrinsic-size:auto 600px; }"
   ],
   [
    "Advanced",
    "Native nesting",
    "The ampersand targets the parent selector itself.",
    ".tab {\n  color:gray;\n  &[aria-selected=\"true\"] { color:white; }\n}"
   ],
   [
    "Common mistakes",
    "Flex overflow",
    "The automatic minimum size may prevent shrinking. Allow the content column to contract.",
    ".content { flex:1; min-width:0; overflow-wrap:anywhere; }"
   ],
   [
    "Common mistakes",
    "Viewport scrollbar",
    "100vw may include the scrollbar. Fill the containing block instead.",
    ".banner { width:100%; }"
   ],
   [
    "Common mistakes",
    "Z-index traps",
    "Children cannot escape an ancestor stacking context. Layer the sibling parents.",
    ".header { position:relative; z-index:2; }\n.feed { position:relative; z-index:1; }"
   ],
   [
    "Common mistakes",
    "Missing transitions",
    "Set the transition on the resting state for a smooth return on mouse leave.",
    "button { transition:background-color .15s; }\nbutton:hover { background-color:#555; }"
   ],
   [
    "Common mistakes",
    "Collapsed margins",
    "Use a grid gap to keep spacing predictable between children.",
    ".stack { display:grid; gap:1rem; }\n.stack > * { margin:0; }"
   ],
   [
    "Common mistakes",
    "Hidden labels",
    "Display none hides content from screen readers too. Visually clip text intended for assistive technology.",
    ".sr { position:absolute; width:1px; height:1px; overflow:hidden; clip-path:inset(50%); white-space:nowrap; }"
   ]
  ]
 },
 "react": {
  "name": "React JS",
  "icon": "react",
  "v": "React 18+ · JSX",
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
    "import { lazy, Suspense } from \"react\";\nconst Chart = lazy(() => import(\"./Chart\"));\nfunction Report() {\n  return <Suspense fallback={<p>Loading…</p>}>\n    <Chart />\n  </Suspense>;\n}\n"
   ],
   [
    "Shortcuts",
    "Default props",
    "A default applies only to missing or undefined values.",
    "function Badge({ label = \"New\" }) { return <b>{label}</b> }"
   ],
   [
    "Shortcuts",
    "Fragments",
    "Group siblings without adding a wrapper to the DOM.",
    "const fields = <><dt>Plan</dt><dd>Free</dd></>"
   ],
   [
    "Shortcuts",
    "State toggle",
    "Compute the next boolean from the queued value.",
    "const [open, setOpen] = useState(false);\nconst toggle = () => setOpen(v => !v);"
   ],
   [
    "Shortcuts",
    "Lazy initialization",
    "Pass a function for expensive initial state. Keep it pure.",
    "const [rows, setRows] = useState(() => buildRows(seed));"
   ],
   [
    "Shortcuts",
    "Conditional props",
    "Native boolean attributes take an expression.",
    "const submit = <button disabled={!valid || pending}>Send</button>"
   ],
   [
    "Shortcuts",
    "Reset with a key",
    "A changed key intentionally remounts the editor for a different document.",
    "const view = <Editor key={doc.id} document={doc} />"
   ],
   [
    "Real projects",
    "Filter a catalogue",
    "Compute matches as you type. Assume products contain id and name.",
    "function Catalog({ products }) {\n const [q,set] = useState(\"\");\n const hits = products.filter(p => p.name.toLowerCase().includes(q.toLowerCase()));\n return <><input aria-label=\"Filter\" value={q} onChange={e=>set(e.target.value)}/><List rows={hits}/></>;\n}"
   ],
   [
    "Real projects",
    "Accessible fields",
    "Import useId from react for unique label associations across instances.",
    "function Email() {\n const id = useId();\n return <><label htmlFor={id}>Email</label><input id={id} type=\"email\"/></>;\n}"
   ],
   [
    "Real projects",
    "Async submit",
    "Handle failure and always release the pending state. Disable the button while saving.",
    "async function submit(e) {\n e.preventDefault(); setPending(true); setError(null);\n try { await save(new FormData(e.currentTarget)); }\n catch { setError(\"Save failed\"); }\n finally { setPending(false); }\n}"
   ],
   [
    "Real projects",
    "Debounce a query",
    "Clear pending work on every new value and on unmount.",
    "function useDebounced(value, ms) {\n const [out,set] = useState(value);\n useEffect(() => {\n  const id=setTimeout(()=>set(value),ms);\n  return ()=>clearTimeout(id);\n },[value,ms]);\n return out;\n}"
   ],
   [
    "Real projects",
    "Shared selection",
    "Keep the selected ID in a parent so the list and detail panel agree.",
    "function Split({rows}) {\n const [id,select] = useState(null);\n return <><Menu rows={rows} onSelect={select}/><Detail id={id}/></>;\n}"
   ],
   [
    "Real projects",
    "Dismiss on Escape",
    "Only subscribe while the panel is open.",
    "useEffect(()=>{\n if (!open) return;\n const key = e => { if(e.key===\"Escape\") setOpen(false); };\n window.addEventListener(\"keydown\",key);\n return ()=>window.removeEventListener(\"keydown\",key);\n},[open]);"
   ],
   [
    "Advanced",
    "Transitions",
    "Keep typing urgent while making expensive result updates interruptible.",
    "const [pending,start] = useTransition();\nfunction change(value) {\n setInput(value);\n start(()=>setQuery(value));\n}"
   ],
   [
    "Advanced",
    "Deferred results",
    "Pass the deferred query to a memoized slow list. This does not debounce requests.",
    "const slowQuery = useDeferredValue(query);\nconst stale = query !== slowQuery;"
   ],
   [
    "Advanced",
    "External stores",
    "Subscribe must return an unsubscribe function. The server snapshot supports hydration.",
    "const online = useSyncExternalStore(subscribe, () => navigator.onLine, () => true);\nfunction subscribe(fn) {\n const c = new AbortController();\n for(const e of [\"online\",\"offline\"]) window.addEventListener(e,fn,{signal:c.signal});\n return ()=>c.abort();\n}"
   ],
   [
    "Advanced",
    "Portals",
    "Render a tooltip into an existing overlay root while preserving React context.",
    "import {createPortal} from \"react-dom\";\nfunction Tip({text}) {\n return createPortal(<div role=\"tooltip\">{text}</div>, document.body);\n}"
   ],
   [
    "Advanced",
    "Stable callbacks",
    "Pair with a memoized child when profiling shows prop churn. Import useCallback from react.",
    "const remove = useCallback(id => {\n setItems(items => items.filter(i=>i.id!==id));\n},[]);"
   ],
   [
    "Advanced",
    "Measure before paint",
    "Use layout effects sparingly for DOM measurements in client components.",
    "const ref = useRef(null);\nconst [height,setHeight] = useState(0);\nuseLayoutEffect(()=>{\n setHeight(ref.current.getBoundingClientRect().height);\n},[]); // attach ref to the element"
   ],
   [
    "Common mistakes",
    "Conditional hooks",
    "Call hooks before an early return so hook order stays stable.",
    "function Page({ready}) {\n const [q,set] = useState(\"\");\n if (!ready) return null;\n return <SearchBox value={q} onChange={set}/>;\n}"
   ],
   [
    "Common mistakes",
    "Immediate invocation",
    "Pass a handler to avoid executing an update during render.",
    "const b = <button onClick={() => select(id)}>Pick</button>"
   ],
   [
    "Common mistakes",
    "Stale requests",
    "Ignore a response after the ID changes or the component unmounts.",
    "useEffect(()=>{\n let active = true;\n load(id).then(x=>{if(active) setData(x)}, e=>{if(active) setError(e)});\n return ()=>{active=false};\n},[id,load]);"
   ],
   [
    "Common mistakes",
    "Uncontrolled inputs",
    "Initialize text fields with strings even while loading data.",
    "<input value={name ?? \"\"} onChange={e=>setName(e.target.value)}/>"
   ],
   [
    "Common mistakes",
    "Mutating props",
    "Sort a copy to avoid changing data owned by a parent.",
    "const ordered = [...rows].sort((a,b)=>a.id-b.id);"
   ],
   [
    "Common mistakes",
    "Unstable dependencies",
    "Construct options inside the effect to avoid reconnecting on every render.",
    "useEffect(()=>{\n const socket = connect({roomId});\n return ()=>socket.close();\n},[roomId]);"
   ]
  ]
 },
 "nextjs": {
  "name": "Next.js",
  "icon": "nextdotjs",
  "v": "Next.js 15 · App Router",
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
    "app/layout.tsx              → root layout\napp/page.tsx                → /\napp/(shop)/cart/page.tsx    → /cart\napp/blog/[slug]/page.tsx    → /blog/hello\napp/docs/[...path]/page.tsx → /docs/a/b\n"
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
    "// app/blog/loading.tsx\nexport default function Loading() {\n  return <p role=\"status\">Loading posts…</p>\n}\n"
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
   ],
   [
    "Shortcuts",
    "Alternate dev port",
    "Forward arguments through npm to avoid a local port conflict.",
    "npm run dev -- -p 4000"
   ],
   [
    "Shortcuts",
    "Production smoke test",
    "Build before starting the optimized server.",
    "npm run build && npm run start -- -p 4000"
   ],
   [
    "Shortcuts",
    "Route groups",
    "Group private screens under one layout without changing their URLs. Enforce access separately.",
    "app/(account)/layout.tsx\napp/(account)/settings/page.tsx"
   ],
   [
    "Shortcuts",
    "Private folders",
    "An underscore excludes a folder from routing discovery.",
    "app/blog/_components/Card.tsx"
   ],
   [
    "Shortcuts",
    "Optional segments",
    "A double bracket catch-all also matches the index path.",
    "app/shop/[[...slug]]/page.tsx"
   ],
   [
    "Shortcuts",
    "Public assets",
    "Reference files in public from the site root.",
    "<a href=\"/guide.pdf\" download>Download guide</a>"
   ],
   [
    "Real projects",
    "Search page",
    "Await searchParams in a server page. Multiple query values arrive as arrays.",
    "type Query = Promise<{q?:string|string[]}>\nexport default async function Page({searchParams}:{searchParams:Query}) {\n const {q} = await searchParams\n return <h1>{Array.isArray(q) ? q[0] : q}</h1>\n}"
   ],
   [
    "Real projects",
    "Missing product",
    "Use a segment-level not-found.tsx for a friendly fallback.",
    "import { notFound } from \"next/navigation\"\n// Inside a server page\nconst product = await findProduct(id)\nif (!product) notFound()"
   ],
   [
    "Real projects",
    "Server redirect",
    "Use a fixed internal destination. Redirect throws, so call it outside try/catch.",
    "import { redirect } from \"next/navigation\"\nif (!session) redirect(\"/login\")"
   ],
   [
    "Real projects",
    "Read a preference",
    "Reading request cookies makes the page dynamic. Use a fallback for new visitors.",
    "import { cookies } from \"next/headers\"\nconst theme = (await cookies()).get(\"theme\")?.value ?? \"light\""
   ],
   [
    "Real projects",
    "Sitemap",
    "Return public canonical URLs from app/sitemap.ts.",
    "import type { MetadataRoute } from \"next\"\nexport default function sitemap(): MetadataRoute.Sitemap {\n return [\"/\",\"/blog\"].map(p=>({url:\"https://example.com\"+p}))\n}"
   ],
   [
    "Real projects",
    "Validate a JSON body",
    "Handle malformed input and wrong types before processing an API request.",
    "export async function POST(req:Request) {\n const data = await req.json().catch(()=>null)\n if(typeof data?.name !== \"string\" || !data.name.trim())\n  return Response.json({error:\"Name required\"},{status:400})\n return Response.json({name:data.name.trim()})\n}"
   ],
   [
    "Advanced",
    "Stream a slow subtree",
    "Keep fast content visible while an async server component loads.",
    "import {Suspense} from \"react\"\nexport default function Page(){\n return <><h1>Report</h1><Suspense fallback=\"Loading totals…\"><Totals/></Suspense></>\n}"
   ],
   [
    "Advanced",
    "Concurrent data",
    "Start independent server reads together. A rejection reaches the closest error boundary.",
    "const [user, posts] = await Promise.all([getUser(id),getPosts(id)])"
   ],
   [
    "Advanced",
    "Request memoization",
    "Wrap a shared server read at module scope to deduplicate matching calls within a render request.",
    "import {cache} from \"react\"\nexport const getPost = cache(async (id:string)=>db.post.findUnique({where:{id}}))"
   ],
   [
    "Advanced",
    "Dynamic metadata",
    "Return page-specific titles from the server segment.",
    "export async function generateMetadata({params}:{params:Promise<{slug:string}>}) {\n const {slug}=await params\n return {title:slug.replaceAll(\"-\",\" \")}\n}"
   ],
   [
    "Advanced",
    "Lazy client feature",
    "Disable server rendering for a browser-only dependency inside a client module.",
    "\"use client\"\nimport dynamic from \"next/dynamic\"\nconst MapWidget = dynamic(()=>import(\"./MapWidget\"),{ssr:false})"
   ],
   [
    "Advanced",
    "Static regeneration",
    "In a compatible static segment, set a literal number of seconds between revalidation opportunities.",
    "export const revalidate = 600"
   ],
   [
    "Common mistakes",
    "Leaking server imports",
    "Install server-only and mark modules that access private configuration.",
    "import \"server-only\"\nexport const apiKey = process.env.API_KEY"
   ],
   [
    "Common mistakes",
    "Hydration mismatch",
    "Render the same initial text on server and client. Read local time after mount.",
    "\"use client\"\nimport {useEffect,useState} from \"react\"\nexport default function Clock(){\n const [time,set]=useState(\"\")\n useEffect(()=>set(new Date().toLocaleTimeString()),[])\n return <time>{time}</time>\n}"
   ],
   [
    "Common mistakes",
    "Stale refresh",
    "Refreshing a client route may reuse cached data. Invalidate affected paths after a server write.",
    "await savePost(input)\nrevalidatePath(\"/blog\")"
   ],
   [
    "Common mistakes",
    "Missing host rules",
    "Constrain external images in next.config.mjs to the intended protocol, host and path.",
    "export default {images:{remotePatterns:[{protocol:\"https\",hostname:\"cdn.example.com\",pathname:\"/photos/**\"}]}}"
   ],
   [
    "Common mistakes",
    "Wrong router import",
    "App Router client components read the current path via next/navigation.",
    "\"use client\"\nimport {usePathname} from \"next/navigation\"\nexport function Current(){return <span>{usePathname()}</span>}"
   ],
   [
    "Common mistakes",
    "Trusting form fields",
    "Treat server actions as public endpoints. Scope mutations to the authenticated owner.",
    "\"use server\"\nexport async function archive(id:string) {\n const user = await requireUser()\n await db.post.updateMany({where:{id,ownerId:user.id},data:{archived:true}})\n}"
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
   ],
   [
    "Shortcuts",
    "Square size",
    "Set width and height together for an avatar.",
    "<img class=\"size-10 rounded-full object-cover\" src=\"/me.jpg\" alt=\"Ada\">"
   ],
   [
    "Shortcuts",
    "Center both axes",
    "Grid centers a single child with one alignment utility.",
    "<div class=\"grid min-h-dvh place-items-center\">Ready</div>"
   ],
   [
    "Shortcuts",
    "Horizontal centering",
    "Combine auto margins with a width constraint.",
    "<div class=\"mx-auto w-full max-w-3xl px-4\">Article</div>"
   ],
   [
    "Shortcuts",
    "Single line",
    "Truncate combines hidden overflow, ellipsis and no wrapping.",
    "<p class=\"max-w-48 truncate\">Long file name</p>"
   ],
   [
    "Shortcuts",
    "Even numbers",
    "Use tabular digits to align changing totals.",
    "<output class=\"font-mono tabular-nums\">008.90</output>"
   ],
   [
    "Shortcuts",
    "Pill shape",
    "Fully round a label regardless of its width.",
    "<span class=\"rounded-full bg-neutral-100 px-3 py-1 text-xs text-black\">Paid</span>"
   ],
   [
    "Real projects",
    "Sidebar shell",
    "Allow the content track to shrink around wide code blocks.",
    "<div class=\"grid gap-8 lg:grid-cols-[16rem_minmax(0,1fr)]\"><aside>Menu</aside><main>Docs</main></div>"
   ],
   [
    "Real projects",
    "Sticky toolbar",
    "Add an opaque backdrop and stacking order so content passes behind controls.",
    "<header class=\"sticky top-0 z-20 border-b border-neutral-800 bg-black p-4\">Actions</header>"
   ],
   [
    "Real projects",
    "Mobile carousel",
    "Combine snapping with fixed child widths. Keep items reachable by keyboard.",
    "<section class=\"flex snap-x gap-4 overflow-x-auto\" tabindex=\"0\"><article class=\"w-72 shrink-0 snap-start\">Post</article></section>"
   ],
   [
    "Real projects",
    "Pricing table",
    "Scroll locally on narrow screens and right-align currency.",
    "<div class=\"overflow-x-auto\"><table class=\"w-full min-w-xl\"><tr><td>Tax</td><td class=\"text-right tabular-nums\">$4</td></tr></table></div>"
   ],
   [
    "Real projects",
    "Notification dot",
    "Position a small status marker relative to the avatar. Include accessible text.",
    "<span class=\"relative inline-block\">Ada<span class=\"absolute -top-1 -right-2 size-2 rounded-full bg-white\"><span class=\"sr-only\">Online</span></span></span>"
   ],
   [
    "Real projects",
    "Print receipt",
    "Suppress controls in print and switch to dark ink.",
    "<article class=\"print:bg-white print:text-black\">Total $10<button class=\"print:hidden\">Pay</button></article>"
   ],
   [
    "Advanced",
    "State attributes",
    "Keep state in markup and style it with attribute variants.",
    "<button aria-expanded=\"true\" class=\"aria-expanded:bg-neutral-700\">Menu</button>"
   ],
   [
    "Advanced",
    "Data variants",
    "Read custom state emitted by a component library.",
    "<div data-state=\"open\" class=\"hidden data-[state=open]:block\">Panel</div>"
   ],
   [
    "Advanced",
    "Named groups",
    "Name the intended ancestor when groups are nested.",
    "<a href=\"/\" class=\"group/link\">Home <span class=\"group-hover/link:translate-x-1 inline-block\">→</span></a>"
   ],
   [
    "Advanced",
    "Custom utilities",
    "Define a v4 utility in the input stylesheet to use it with responsive variants.",
    "@utility text-balance-pretty { text-wrap: pretty; }"
   ],
   [
    "Advanced",
    "Parent selection",
    "Highlight a card containing a checked checkbox.",
    "<label class=\"border p-3 has-checked:border-white\"><input type=\"checkbox\"> Subscribe</label>"
   ],
   [
    "Advanced",
    "Child selectors",
    "An arbitrary variant applies consistent styling to immediate links.",
    "<nav class=\"[&>a]:underline\"><a href=\"/\">Home</a></nav>"
   ],
   [
    "Common mistakes",
    "Mobile breakpoint",
    "sm applies from the small breakpoint upward. Set the mobile layout with unprefixed classes.",
    "<div class=\"flex flex-col sm:flex-row\">Content</div>"
   ],
   [
    "Common mistakes",
    "Conflicting utilities",
    "Class attribute order does not decide generated CSS priority. Emit one size.",
    "const pad = dense ? \"p-2\" : \"p-6\";\n<section className={pad}>Body</section>"
   ],
   [
    "Common mistakes",
    "Runtime colors",
    "Use a CSS variable when values arrive from an API. Keep the utility literal.",
    "<div style=\"--brand:#123456\" class=\"bg-(--brand)\">Brand</div>"
   ],
   [
    "Common mistakes",
    "Shrinking icons",
    "Flex items shrink by default. Reserve the icon width.",
    "<div class=\"flex\"><span class=\"size-6 shrink-0\">★</span><p>Details</p></div>"
   ],
   [
    "Common mistakes",
    "Missing library classes",
    "Explicitly register ignored external component sources relative to the stylesheet.",
    "@source \"../node_modules/my-ui/dist\";"
   ],
   [
    "Common mistakes",
    "Invisible focus",
    "Pair an outline reset with a clear replacement for keyboard users.",
    "<button class=\"focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white bg-black text-white\">Continue</button>"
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
   ],
   [
    "Shortcuts",
    "Structured bindings",
    "Unpack a pair by name. Use references for large elements.",
    "#include <utility>\nauto [id, count] = std::pair{42, 3};"
   ],
   [
    "Shortcuts",
    "Type aliases",
    "Shorten repeated types without introducing a distinct type.",
    "#include <vector>\nusing Samples = std::vector<double>;\nSamples readings{1.2,3.4};"
   ],
   [
    "Shortcuts",
    "Range loops",
    "Use const references to read large objects without copies.",
    "for (const auto& row : rows) process(row);"
   ],
   [
    "Shortcuts",
    "Compile checks",
    "Reject unsupported assumptions at compile time.",
    "static_assert(sizeof(int) >= 4);"
   ],
   [
    "Shortcuts",
    "Debug build",
    "Use a GCC debug build for source-level stepping in GDB.",
    "g++ -std=c++20 -g -O0 main.cpp -o demo\ngdb ./demo"
   ],
   [
    "Shortcuts",
    "GDB stepping",
    "Break at main, run, step over a statement and inspect local variables.",
    "break main\nrun\nnext\ninfo locals\nbacktrace"
   ],
   [
    "Real projects",
    "Parse numbers",
    "Check the end pointer to reject trailing junk like 42px.",
    "#include <charconv>\n#include <string_view>\nstd::string_view s=\"42\"; int n{};\nauto end=s.data()+s.size();\nauto [p,ec]=std::from_chars(s.data(),end,n);\nbool valid = ec==std::errc{} && p==end;"
   ],
   [
    "Real projects",
    "Read structured text",
    "Extract whitespace-separated fields and validate stream state.",
    "#include <sstream>\nstd::istringstream line(\"tea 12\");\nstd::string sku; int qty{};\nbool valid=bool(line >> sku >> qty);"
   ],
   [
    "Real projects",
    "List CSV files",
    "Filter directory entries by extension and type. Handle filesystem_error if the folder is inaccessible.",
    "#include <filesystem>\n#include <iostream>\nfor (const auto& e: std::filesystem::directory_iterator(\".\"))\n if(e.is_regular_file() && e.path().extension()==\".csv\")\n  std::cout << e.path() << '\\n';"
   ],
   [
    "Real projects",
    "Job queue",
    "Read the front item before popping. Check emptiness first.",
    "#include <queue>\nstd::queue<int> jobs;\njobs.push(7);\nif(!jobs.empty()){ auto id=jobs.front(); jobs.pop(); }"
   ],
   [
    "Real projects",
    "Elapsed time",
    "Use a monotonic clock to measure a duration across clock adjustments.",
    "#include <chrono>\nusing Clock=std::chrono::steady_clock;\nauto start=Clock::now();\n// perform work\nauto ms=std::chrono::duration<double,std::milli>(Clock::now()-start).count();"
   ],
   [
    "Real projects",
    "Top scores",
    "Partial sorting orders only the requested prefix. Ensure the input has at least two elements.",
    "#include <algorithm>\n#include <functional>\nint a[]{5,9,3,7};\nstd::partial_sort(a,a+2,a+4,std::greater<>{}); // 9, 7"
   ],
   [
    "Advanced",
    "Concepts",
    "Constrain a template to integral arguments at the declaration.",
    "#include <concepts>\ntemplate<std::integral T>\nconstexpr bool even(T n){ return n%2==0; }"
   ],
   [
    "Advanced",
    "Lazy views",
    "Combine filter and transform without an intermediate vector. Keep the backing range alive.",
    "#include <ranges>\nint a[]{1,2,3,4};\nauto squares = a | std::views::filter([](int n){return n%2==0;})\n | std::views::transform([](int n){return n*n;});"
   ],
   [
    "Advanced",
    "RAII locks",
    "Use a named guard for the entire critical section. All callers must use the same mutex.",
    "#include <mutex>\nstd::mutex mu; int total{};\nvoid add(){ std::scoped_lock lock(mu); ++total; }"
   ],
   [
    "Advanced",
    "Joining threads",
    "A jthread joins on destruction. Compile with thread support such as -pthread on Linux.",
    "#include <thread>\nint value{};\n{ std::jthread worker([&]{value=42;}); }\n// value can now be read"
   ],
   [
    "Advanced",
    "Weak ownership",
    "Lock a weak reference once before using it. It may have expired.",
    "#include <memory>\nauto owner=std::make_shared<int>(3);\nstd::weak_ptr<int> observer=owner;\nif(auto p=observer.lock()) ++*p;"
   ],
   [
    "Advanced",
    "Fold expressions",
    "A binary fold supplies zero even for an empty argument pack.",
    "template<class... T>\nconstexpr auto sum(T... xs){ return (0 + ... + xs); }\nstatic_assert(sum(1,2,3)==6);"
   ],
   [
    "Common mistakes",
    "Dangling view",
    "A string_view does not own its buffer. Keep the original string alive and stable.",
    "#include <string>\n#include <string_view>\nstd::string owner=\"hello\";\nstd::string_view view=owner;"
   ],
   [
    "Common mistakes",
    "Iterator invalidation",
    "Vector growth can relocate elements. Reacquire references after adding elements.",
    "#include <vector>\nstd::vector<int> v{1};\nv.push_back(2);\nauto& first=v.front();"
   ],
   [
    "Common mistakes",
    "Unsigned countdown",
    "An unsigned index cannot drop below zero. Test before decrementing.",
    "for(auto i=v.size(); i>0; --i) process(v[i-1]);"
   ],
   [
    "Common mistakes",
    "Uninitialized scalars",
    "Use braces to value-initialize counters before increments.",
    "int count{};\n++count;"
   ],
   [
    "Common mistakes",
    "Deleting via base",
    "A public virtual destructor enables safe deletion through a base pointer.",
    "struct Base { virtual ~Base() = default; };\nstruct File : Base {};"
   ],
   [
    "Common mistakes",
    "Overflow before assignment",
    "Widen operands before multiplication. Assigning the already overflowed result is too late.",
    "int n=100000;\nlong long area=1LL*n*n;"
   ]
  ]
 },
 "git": {
  "name": "Git",
  "icon": "git",
  "v": "Git CLI",
  "url": "git-scm.com/docs",
  "desc": "Track changes, collaborate on branches and recover from mistakes.",
  "cards": [
   [
    "Basics",
    "Initialize",
    "Create a repository inside a new project directory.",
    "git init -b main"
   ],
   [
    "Basics",
    "Clone",
    "Download history and configure origin automatically.",
    "git clone https://github.com/OWNER/REPO.git"
   ],
   [
    "Basics",
    "Identity",
    "Set attribution only in the current repository.",
    "git config user.name \"Ada Lee\"\ngit config user.email \"ada@example.com\""
   ],
   [
    "Basics",
    "Inspect",
    "Short status shows staged changes first and working changes second.",
    "git status --short --branch"
   ],
   [
    "Basics",
    "Stage",
    "Stage the file as it exists now. Later edits require another add.",
    "git add -- README.md"
   ],
   [
    "Basics",
    "Commit",
    "Review the staged snapshot and record a focused change.",
    "git diff --cached\ngit commit -m \"Document local setup\""
   ],
   [
    "Branches",
    "Start a feature",
    "Branch from the current commit and switch immediately.",
    "git switch -c feature/search"
   ],
   [
    "Branches",
    "Compare work",
    "The three-dot diff starts at the merge base.",
    "git diff main...HEAD"
   ],
   [
    "Branches",
    "Publish branch",
    "Push to a shared remote only when ready. Set upstream tracking.",
    "git push -u origin feature/search"
   ],
   [
    "Branches",
    "Fetch",
    "Refresh remote tracking references without merging changes into your branch.",
    "git fetch origin"
   ],
   [
    "Branches",
    "Fast-forward",
    "Stop when histories diverge so you can choose how to integrate.",
    "git switch main\ngit pull --ff-only"
   ],
   [
    "Branches",
    "Merge locally",
    "Start clean. Integrate the feature into the currently checked out main branch.",
    "git switch main\ngit merge feature/search"
   ],
   [
    "Shortcuts",
    "Previous branch",
    "Toggle back to the last checked out branch.",
    "git switch -"
   ],
   [
    "Shortcuts",
    "Visual history",
    "See branch relationships and recent decorations in a terminal.",
    "git log --oneline --graph --decorate -20"
   ],
   [
    "Shortcuts",
    "Stage hunks",
    "Choose y to stage, n to skip, s to split and q to finish.",
    "git add -p"
   ],
   [
    "Shortcuts",
    "Show one file",
    "Read the committed version without changing working files.",
    "git show HEAD:README.md"
   ],
   [
    "Shortcuts",
    "Find a string",
    "Search tracked code with line numbers and a path restriction.",
    "git grep -n \"TODO\" -- src"
   ],
   [
    "Shortcuts",
    "Local alias",
    "Save a frequently used command inside this repository.",
    "git config alias.st \"status -sb\"\ngit st"
   ],
   [
    "Real projects",
    "Pause work",
    "Include untracked files. Apply keeps the stash available for recovery.",
    "git stash push -u -m \"Search WIP\"\ngit stash list\ngit stash apply 'stash@{0}'"
   ],
   [
    "Real projects",
    "Resolve a merge",
    "Edit conflict markers and test before continuing the merge.",
    "git status\ngit add -- src/app.js\ngit merge --continue"
   ],
   [
    "Real projects",
    "Review release",
    "List changes reachable from HEAD since the previous release tag.",
    "git log v1.0.0..HEAD --oneline\ngit diff --stat v1.0.0 HEAD"
   ],
   [
    "Real projects",
    "Track a rename",
    "Follow one path through its earlier names.",
    "git log --follow -- src/app.js"
   ],
   [
    "Real projects",
    "Find a regression",
    "Search for commits that changed the number of occurrences of a string.",
    "git log -S \"calculateTax\" -p -- src"
   ],
   [
    "Real projects",
    "Hotfix copy",
    "Create a separate worktree without disturbing unfinished edits.",
    "git worktree add -b hotfix/login ../login-fix origin/main"
   ],
   [
    "Advanced",
    "Cherry-pick",
    "Apply a selected commit to the current branch. Inspect it first.",
    "git show COMMIT_ID\ngit cherry-pick COMMIT_ID"
   ],
   [
    "Advanced",
    "Interactive rebase",
    "Rewrite only your own unpublished commits. Use reword or squash in the editor.",
    "git rebase -i HEAD~3"
   ],
   [
    "Advanced",
    "Binary search history",
    "Start clean. Mark each checkout good or bad after testing until Git identifies the first failure.",
    "git bisect start HEAD v1.0.0\n# after each test: git bisect good OR git bisect bad\ngit bisect reset"
   ],
   [
    "Advanced",
    "Recover a tip",
    "Locate the missing commit in the local reflog. Create a branch at its actual ID.",
    "git reflog -20\ngit branch recovered COMMIT_ID"
   ],
   [
    "Advanced",
    "Compare patch series",
    "Inspect changes introduced while rebasing one feature series.",
    "git range-diff main..old-feature main..feature"
   ],
   [
    "Advanced",
    "Check ignored paths",
    "Identify which pattern excluded a local file.",
    "git check-ignore -v -- build/output.js"
   ],
   [
    "Common mistakes",
    "Accidental staging",
    "Remove a path from the index changes while keeping working edits.",
    "git restore --staged -- README.md"
   ],
   [
    "Common mistakes",
    "Shared bad commit",
    "Create a compensating commit to preserve published history.",
    "git revert COMMIT_ID"
   ],
   [
    "Common mistakes",
    "Detached HEAD",
    "Save commits on a branch before switching away.",
    "git switch -c rescue"
   ],
   [
    "Common mistakes",
    "Ignoring tracked files",
    "Ignore rules do not apply to tracked files. Check the index before changing it.",
    "git ls-files -- config.local"
   ],
   [
    "Common mistakes",
    "Amend scope",
    "Amending replaces the tip and includes staged edits. Inspect them first and use only on private work.",
    "git diff --cached\ngit commit --amend --no-edit"
   ],
   [
    "Common mistakes",
    "Unfinished rebase",
    "After resolving files use rebase continuation instead of starting another pull.",
    "git status\ngit add -- src/app.js\ngit rebase --continue"
   ]
  ]
 },
 "sql": {
  "name": "SQL",
  "icon": "postgresql",
  "v": "PostgreSQL · SQL",
  "url": "www.postgresql.org/docs/current/",
  "desc": "Query orders, analyze sales and maintain relational data. Examples use PostgreSQL.",
  "cards": [
   [
    "Basics",
    "Sample schema",
    "Use a scratch database. Later queries use these two tables.",
    "CREATE TABLE customers(id int PRIMARY KEY, name text NOT NULL);\nCREATE TABLE orders(id int PRIMARY KEY, customer_id int REFERENCES customers, total numeric(10,2), status text, created_at timestamptz DEFAULT now());"
   ],
   [
    "Basics",
    "Seed rows",
    "Run once after creating the example tables.",
    "INSERT INTO customers VALUES (1,'Ada'),(2,'Lin');\nINSERT INTO orders(id,customer_id,total,status) VALUES (10,1,25,'paid'),(11,1,9,'open');"
   ],
   [
    "Basics",
    "Select columns",
    "Use aliases to label computed output.",
    "SELECT id, total * 100 AS cents FROM orders;"
   ],
   [
    "Basics",
    "Filter",
    "Combine required conditions with AND. Parenthesize alternatives.",
    "SELECT * FROM orders WHERE status IN ('paid','open') AND total >= 10;"
   ],
   [
    "Basics",
    "Sort",
    "Use a unique tie breaker so the first page is predictable.",
    "SELECT * FROM orders ORDER BY created_at DESC, id DESC LIMIT 20;"
   ],
   [
    "Basics",
    "Distinct",
    "Return unique combinations of selected fields.",
    "SELECT DISTINCT status FROM orders;"
   ],
   [
    "Queries",
    "Inner join",
    "Match each order to its customer.",
    "SELECT c.name,o.total FROM customers c JOIN orders o ON o.customer_id=c.id;"
   ],
   [
    "Queries",
    "Left join",
    "Keep customers without any orders. Count a nullable child column.",
    "SELECT c.id,count(o.id) FROM customers c LEFT JOIN orders o ON o.customer_id=c.id GROUP BY c.id;"
   ],
   [
    "Queries",
    "Group filter",
    "WHERE filters rows before aggregation. HAVING filters aggregated groups.",
    "SELECT customer_id,sum(total) FROM orders WHERE status='paid' GROUP BY customer_id HAVING sum(total)>10;"
   ],
   [
    "Queries",
    "Case expression",
    "Classify values without updating stored rows.",
    "SELECT id, CASE WHEN total>=20 THEN 'large' ELSE 'other' END AS size FROM orders;"
   ],
   [
    "Queries",
    "Existence",
    "Avoid duplicating customers with multiple qualifying orders.",
    "SELECT * FROM customers c WHERE EXISTS (SELECT 1 FROM orders o WHERE o.customer_id=c.id);"
   ],
   [
    "Queries",
    "Combine rows",
    "UNION ALL keeps duplicates and avoids unnecessary deduplication.",
    "SELECT name FROM customers UNION ALL SELECT 'Guest';"
   ],
   [
    "Shortcuts",
    "Inspect tables",
    "Run these meta commands inside psql without semicolons.",
    "\\dt\n\\d orders"
   ],
   [
    "Shortcuts",
    "Expanded display",
    "Turn a wide row into a vertical list in psql.",
    "\\x auto\nSELECT * FROM orders LIMIT 1;"
   ],
   [
    "Shortcuts",
    "Time queries",
    "Enable client-reported timing in psql.",
    "\\timing on"
   ],
   [
    "Shortcuts",
    "Repeat a query",
    "Refresh the last query every five seconds. Stop with Ctrl+C.",
    "SELECT count(*) FROM orders;\n\\watch 5"
   ],
   [
    "Shortcuts",
    "Export CSV",
    "In psql the client writes this file locally. Choose an unused filename.",
    "\\copy (SELECT * FROM orders) TO 'orders.csv' CSV HEADER"
   ],
   [
    "Shortcuts",
    "Quick help",
    "Look up statement grammar or psql commands.",
    "\\h SELECT\n\\?"
   ],
   [
    "Real projects",
    "Daily sales",
    "Group by UTC calendar day to avoid client time zone changes.",
    "SELECT (created_at AT TIME ZONE 'UTC')::date AS day,sum(total) FROM orders WHERE status='paid' GROUP BY 1 ORDER BY 1;"
   ],
   [
    "Real projects",
    "Inactive customers",
    "Find customers with no orders using a correlated anti-join.",
    "SELECT * FROM customers c WHERE NOT EXISTS (SELECT FROM orders o WHERE o.customer_id=c.id);"
   ],
   [
    "Real projects",
    "Fulfillment report",
    "Compute several measures from the same row set.",
    "SELECT count(*) FILTER (WHERE status='open') AS pending, sum(total) FILTER (WHERE status='paid') AS revenue FROM orders;"
   ],
   [
    "Real projects",
    "Upsert",
    "On a duplicate primary key update only the intended column.",
    "INSERT INTO customers VALUES(1,'Ada') ON CONFLICT(id) DO UPDATE SET name=excluded.name;"
   ],
   [
    "Real projects",
    "Preview changes",
    "Inspect affected records and roll back this practice update.",
    "BEGIN;\nUPDATE orders SET status='paid' WHERE id=11 AND status='open' RETURNING *;\nROLLBACK;"
   ],
   [
    "Real projects",
    "Recent activity",
    "A rolling interval spans the last seven days from now.",
    "SELECT * FROM orders WHERE created_at >= now()-interval '7 days';"
   ],
   [
    "Advanced",
    "Rank per customer",
    "Window functions retain detail rows. Filter ranks in an outer query.",
    "WITH ranked AS (\n SELECT *,row_number() OVER(PARTITION BY customer_id ORDER BY total DESC NULLS LAST,id) AS rn FROM orders\n) SELECT * FROM ranked WHERE rn<=3;"
   ],
   [
    "Advanced",
    "Running balance",
    "Use a row frame and stable order to handle simultaneous events.",
    "SELECT id,sum(total) OVER(ORDER BY created_at,id ROWS UNBOUNDED PRECEDING) FROM orders;"
   ],
   [
    "Advanced",
    "Previous order",
    "Lag returns NULL for the first order of each customer.",
    "SELECT id,total-lag(total) OVER(PARTITION BY customer_id ORDER BY created_at,id) AS delta FROM orders;"
   ],
   [
    "Advanced",
    "Composite index",
    "Align the leading key with equality filtering and subsequent keys with ordering. Indexes add write costs.",
    "CREATE INDEX orders_customer_date ON orders(customer_id,created_at DESC,id DESC);"
   ],
   [
    "Advanced",
    "Read a plan",
    "Plain EXPLAIN estimates work. ANALYZE actually executes the statement.",
    "EXPLAIN (ANALYZE,BUFFERS) SELECT * FROM orders WHERE customer_id=1;"
   ],
   [
    "Advanced",
    "Keyset pagination",
    "Pass the previous page’s final timestamp and ID. Use non-null ordering keys.",
    "SELECT * FROM orders WHERE (created_at,id)<('2026-01-01 00:00+00',42) ORDER BY created_at DESC,id DESC LIMIT 20;"
   ],
   [
    "Common mistakes",
    "Null comparisons",
    "Equality with NULL yields unknown. Use IS NULL.",
    "SELECT * FROM orders WHERE total IS NULL;"
   ],
   [
    "Common mistakes",
    "Integer division",
    "Cast before division and guard a zero denominator.",
    "SELECT 1::numeric / NULLIF(2,0);"
   ],
   [
    "Common mistakes",
    "Empty sums",
    "SUM over no rows yields NULL. Supply zero for a dashboard.",
    "SELECT coalesce(sum(total),0) FROM orders WHERE false;"
   ],
   [
    "Common mistakes",
    "Lost left rows",
    "Put optional child conditions in ON to preserve unmatched parents.",
    "SELECT c.id,o.id FROM customers c LEFT JOIN orders o ON c.id=o.customer_id AND o.status='paid';"
   ],
   [
    "Common mistakes",
    "Inclusive dates",
    "Use a half-open range to include the last day without including next month.",
    "SELECT * FROM orders WHERE created_at>='2026-01-01 00:00+00' AND created_at<'2026-02-01 00:00+00';"
   ],
   [
    "Common mistakes",
    "Concatenated input",
    "Bind user values through your driver. Here is the PostgreSQL prepared statement syntax.",
    "PREPARE find_order(int) AS SELECT * FROM orders WHERE id=$1;\nEXECUTE find_order(10);"
   ]
  ]
 },
 "typescript": {
  "name": "TypeScript",
  "icon": "typescript",
  "v": "TypeScript 5.x",
  "url": "www.typescriptlang.org/docs/",
  "desc": "Model application data, narrow unknown values and design reusable types.",
  "cards": [
   [
    "Basics",
    "Install locally",
    "Create a project configuration in an npm project.",
    "npm install -D typescript@5\nnpx tsc --init --strict"
   ],
   [
    "Basics",
    "Annotations",
    "Declare a type for a variable that will change later.",
    "let attempts: number = 0;\nattempts++;"
   ],
   [
    "Basics",
    "Inference",
    "Let the compiler infer simple expressions.",
    "const labels = [\"one\",\"two\"]; // string[]"
   ],
   [
    "Basics",
    "Object shape",
    "Optional properties may be absent.",
    "interface User { id: number; name?: string }\nconst user: User = {id:1};"
   ],
   [
    "Basics",
    "Function contracts",
    "A default parameter gets its type from the default value.",
    "function price(qty:number, rate=10):number { return qty*rate; }"
   ],
   [
    "Basics",
    "Tuple",
    "Give positional values fixed types and names.",
    "type Point = [x:number,y:number];\nconst p:Point = [2,3];"
   ],
   [
    "Shortcuts",
    "Type check",
    "Use with a bundler that already emits JavaScript.",
    "npx tsc --noEmit"
   ],
   [
    "Shortcuts",
    "Watch changes",
    "Keep incremental diagnostics open in another terminal.",
    "npx tsc --noEmit --watch"
   ],
   [
    "Shortcuts",
    "Copy a shape",
    "Use typeof in type position to derive a shape from an existing value.",
    "const defaults = {limit:20};\ntype Options = typeof defaults;"
   ],
   [
    "Shortcuts",
    "Extract keys",
    "Restrict a parameter to declared property names.",
    "type Field = keyof {id:number; name:string};"
   ],
   [
    "Shortcuts",
    "Element type",
    "Index an array type with number to extract a single item type.",
    "const rows = [{id:1}];\ntype Row = (typeof rows)[number];"
   ],
   [
    "Shortcuts",
    "Literal options",
    "Keep a single source for runtime choices and compile-time unions.",
    "const modes = [\"light\",\"dark\"] as const;\ntype Mode = typeof modes[number];"
   ],
   [
    "Real projects",
    "Patch requests",
    "Allow partial edits while excluding the immutable identifier.",
    "type Account = {id:number;name:string;email:string};\ntype Patch = Partial<Omit<Account,\"id\">>;"
   ],
   [
    "Real projects",
    "Public DTO",
    "Allowlist public fields. Construct a fresh object to omit extra runtime values.",
    "type Person={id:number;privateNote:string};\nconst dto=(p:Person):Pick<Person,\"id\">=>({id:p.id});"
   ],
   [
    "Real projects",
    "Lookup map",
    "Require a label for each state.",
    "type State = \"open\" | \"closed\";\nconst label:Record<State,string> = {open:\"Active\",closed:\"Done\"};"
   ],
   [
    "Real projects",
    "Loading state",
    "A discriminated union rules out simultaneous loading and success states.",
    "type Load<T> = {kind:\"loading\"} | {kind:\"done\";data:T} | {kind:\"error\";message:string};"
   ],
   [
    "Real projects",
    "Validate JSON",
    "Accept unknown and check its shape before accessing fields.",
    "function isUser(x:unknown):x is {id:number} {\n return typeof x===\"object\" && x!==null && \"id\" in x && typeof x.id===\"number\";\n}"
   ],
   [
    "Real projects",
    "DOM events",
    "Narrow the event target before reading input-specific properties.",
    "document.addEventListener(\"input\",e=>{\n if(e.target instanceof HTMLInputElement) console.log(e.target.value);\n});"
   ],
   [
    "Advanced",
    "Generic lookup",
    "Constrain a key to the input object and preserve its exact result type.",
    "function get<T,K extends keyof T>(obj:T,key:K):T[K]{ return obj[key]; }"
   ],
   [
    "Advanced",
    "Mapped types",
    "Transform every property while preserving the key set.",
    "type Flags<T> = { [K in keyof T]: boolean };"
   ],
   [
    "Advanced",
    "Conditional inference",
    "Infer a payload from a matching shape and reject incompatible inputs.",
    "type Payload<T> = T extends {data:infer D} ? D : never;"
   ],
   [
    "Advanced",
    "Template literals",
    "Build a union of allowed event names from existing keys.",
    "type Events<T> = `${keyof T & string}Changed`;"
   ],
   [
    "Advanced",
    "Async return",
    "Unwrap nested promise types without manually duplicating the payload.",
    "async function load(){return {id:1}}\ntype Item=Awaited<ReturnType<typeof load>>;"
   ],
   [
    "Advanced",
    "Exhaustive switch",
    "Adding a variant causes a compile error where the remaining type must be never.",
    "function render(s:\"ok\"|\"error\"){\n switch(s){case \"ok\":return \"Done\";case \"error\":return \"Failed\";}\n const impossible:never=s; return impossible;\n}"
   ],
   [
    "Common mistakes",
    "Any escape hatch",
    "Unknown forces a check before calling methods.",
    "function upper(v:unknown){return typeof v===\"string\" ? v.toUpperCase() : \"\";}"
   ],
   [
    "Common mistakes",
    "Missing array entries",
    "Model a possibly absent first item. Enable noUncheckedIndexedAccess for indexed reads.",
    "function first<T>(xs:T[]):T|undefined { return xs[0]; }"
   ],
   [
    "Common mistakes",
    "Assertions at runtime",
    "A type assertion cannot convert text. Parse and validate the actual value.",
    "const id=Number(\"42\");\nif(!Number.isSafeInteger(id)) throw Error(\"Bad ID\");"
   ],
   [
    "Common mistakes",
    "Non-null assertions",
    "Check a DOM lookup instead of assuming an element exists.",
    "const node=document.getElementById(\"app\");\nif(!node) throw Error(\"Missing root\");"
   ],
   [
    "Common mistakes",
    "Readonly depth",
    "Readonly is shallow. Mark the nested array separately.",
    "type Config = Readonly<{tags:readonly string[]}>;"
   ],
   [
    "Common mistakes",
    "Caught errors",
    "Thrown values can be strings or objects. Narrow before reading message.",
    "try { JSON.parse(\"{\"); } catch(e) {\n console.error(e instanceof Error ? e.message : String(e));\n}"
   ]
  ]
 },
 "docker": {
  "name": "Docker",
  "icon": "docker",
  "v": "Docker CLI · Compose v2",
  "url": "docs.docker.com/",
  "desc": "Build images, run isolated services and investigate container failures.",
  "cards": [
   [
    "Basics",
    "Check the engine",
    "Look for both client and server versions.",
    "docker version"
   ],
   [
    "Basics",
    "Fetch image",
    "A tag selects a release line. Pull updates your local copy.",
    "docker pull nginx:alpine"
   ],
   [
    "Basics",
    "Run a local server",
    "Bind to loopback for local development. The host port comes first.",
    "docker run -d --name web -p 127.0.0.1:8080:80 nginx:alpine"
   ],
   [
    "Basics",
    "List containers",
    "Include stopped containers to find failed launches.",
    "docker ps -a"
   ],
   [
    "Basics",
    "Stop and resume",
    "Stop requests a graceful shutdown. Start reuses the container configuration.",
    "docker stop web\ndocker start web"
   ],
   [
    "Basics",
    "Image inventory",
    "Compare local tags, IDs and sizes.",
    "docker image ls"
   ],
   [
    "Shortcuts",
    "Follow logs",
    "Start with recent lines. Ctrl+C stops following logs.",
    "docker logs -f --tail 50 web"
   ],
   [
    "Shortcuts",
    "Open a shell",
    "Use sh on minimal images when Bash is absent.",
    "docker exec -it web sh"
   ],
   [
    "Shortcuts",
    "Print ports",
    "Discover mapped host addresses without reading full configuration.",
    "docker port web"
   ],
   [
    "Shortcuts",
    "Show resource use",
    "Take a single CPU and memory snapshot.",
    "docker stats --no-stream"
   ],
   [
    "Shortcuts",
    "Compact names",
    "Use a format field to feed scripts without table headers.",
    "docker ps --format '{{.Names}}'"
   ],
   [
    "Shortcuts",
    "Disk usage",
    "Inspect reclaimable space before considering cleanup.",
    "docker system df -v"
   ],
   [
    "Real projects",
    "Static site image",
    "Save as Dockerfile beside the public folder. Copy only build output.",
    "FROM nginx:alpine\nCOPY public/ /usr/share/nginx/html/"
   ],
   [
    "Real projects",
    "Build and tag",
    "The final dot sends the current directory as the build context.",
    "docker build -t local/site:demo ."
   ],
   [
    "Real projects",
    "Read-only preview",
    "In Bash mount a local folder for editing without rebuilding.",
    "docker run --rm -p 127.0.0.1:8090:80 -v \"$PWD/public:/usr/share/nginx/html:ro\" nginx:alpine"
   ],
   [
    "Real projects",
    "Persistent data",
    "Use a named volume for files that must survive container removal.",
    "docker volume create reports\ndocker run --rm -v reports:/data alpine ls /data"
   ],
   [
    "Real projects",
    "Compose project",
    "Save as compose.yaml. The build context needs a Dockerfile.",
    "services:\n  site:\n    build: .\n    ports:\n      - \"127.0.0.1:8081:80\""
   ],
   [
    "Real projects",
    "Run the stack",
    "Validate the manifest before building and starting services.",
    "docker compose config --quiet\ndocker compose up -d --build\ndocker compose ps"
   ],
   [
    "Advanced",
    "Multi-stage builds",
    "Assume a Node project with a lockfile and a build producing dist. Ship only static output.",
    "FROM node:22-alpine AS build\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci\nCOPY . .\nRUN npm run build\nFROM nginx:alpine\nCOPY --from=build /app/dist /usr/share/nginx/html"
   ],
   [
    "Advanced",
    "Build cache",
    "With BuildKit, cache package downloads between dependency installs.",
    "RUN --mount=type=cache,target=/root/.npm npm ci"
   ],
   [
    "Advanced",
    "Health checks",
    "In an Alpine image with wget probe a real HTTP endpoint. Health status alone does not restart a container.",
    "HEALTHCHECK --interval=30s --timeout=3s CMD wget -q -O /dev/null http://127.0.0.1/ || exit 1"
   ],
   [
    "Advanced",
    "Limit resources",
    "Bound memory and CPU for a local workload. Adjust after measuring actual peaks.",
    "docker run --rm --memory=256m --cpus=0.5 alpine echo ready"
   ],
   [
    "Advanced",
    "Image architecture",
    "Inspect available target platforms before running on a different CPU.",
    "docker buildx imagetools inspect nginx:alpine"
   ],
   [
    "Advanced",
    "Service discovery",
    "Use a user-defined network for container name resolution. Run with the web example already started.",
    "docker network create demo-net\ndocker network connect demo-net web\ndocker run --rm --network demo-net alpine wget -qO- http://web"
   ],
   [
    "Common mistakes",
    "Oversized context",
    "Add exclusions to .dockerignore before building. Keep private files outside images.",
    ".git\nnode_modules\n.env*\n*.pem"
   ],
   [
    "Common mistakes",
    "Exited container",
    "Read exit status and out-of-memory state before restarting.",
    "docker inspect -f '{{.State.ExitCode}} {{.State.OOMKilled}}' web"
   ],
   [
    "Common mistakes",
    "Wrong localhost",
    "Inside Compose use the service name and its container port. Run from a peer that has wget.",
    "wget -qO- http://site:80/"
   ],
   [
    "Common mistakes",
    "Stale build",
    "Restarting does not rebuild an image. Rebuild the changed service.",
    "docker compose up -d --build site"
   ],
   [
    "Common mistakes",
    "Hidden files",
    "Mounting over a nonempty directory obscures existing files. Inspect mount targets.",
    "docker inspect -f '{{range .Mounts}}{{println .Destination}}{{end}}' web"
   ],
   [
    "Common mistakes",
    "Port collision",
    "Find the container already publishing the requested host port.",
    "docker ps --filter publish=8080"
   ]
  ]
 }
}