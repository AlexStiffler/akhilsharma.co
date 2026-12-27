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
    "name: str = \"Ada\"\ncount = int(\"42\")\nprice = 9.5\nready = count > 0\nprint(type(price))  # <class 'float'>"
   ],
   [
    "Basics",
    "Strings & formatting",
    "Strip outer whitespace before splitting. An f-string can format numbers directly.",
    "text = \"  red,blue  \"\ntags = text.strip().split(\",\")\nprint(\" / \".join(tags))  # red / blue\nprint(f\"{3.14159:.2f}\")  # 3.14"
   ],
   [
    "Basics",
    "Arithmetic",
    "Floor division rounds down. Use divmod when you need both parts.",
    "print(17 / 5)       # 3.4\nprint(17 // 5)      # 3\nprint(17 % 5)       # 2\nprint(2 ** 8)       # 256\nprint(divmod(17, 5))  # (3, 2)"
   ],
   [
    "Basics",
    "Conditions",
    "Comparisons can be chained. Check for a missing value with is None.",
    "score = 84\nif score is None:\n    print(\"Missing\")\nelif 80 <= score <= 100:\n    print(\"Pass\")\nelse:\n    print(\"Review\")"
   ],
   [
    "Collections",
    "Lists & slices",
    "Indexes start at zero. A slice excludes the stop index and returns a new list.",
    "a = [3, 1, 4, 2]\na.append(5)\nprint(a[-1])    # 5\nprint(a[1:3])   # [1, 4]\nprint(a[::-1])  # reversed copy"
   ],
   [
    "Collections",
    "Dictionaries",
    "Use get for a fallback and items to iterate over key-value pairs.",
    "counts = {}\nfor word in \"a b a\".split():\n    counts[word] = counts.get(word, 0) + 1\nfor key, n in counts.items():\n    print(key, n)"
   ],
   [
    "Collections",
    "Sets & tuples",
    "Set operations remove duplicates. Tuples unpack into named variables.",
    "a, b = {1, 2}, {2, 3}\nprint(a & b)  # {2}\nprint(a | b)  # {1, 2, 3}\nprint(a - b)  # {1}\nx, y = (10, 20)"
   ],
   [
    "Collections",
    "Loops & comprehensions",
    "Use enumerate for positions and zip to pair values. strict catches unequal lengths.",
    "names = [\"Ada\", \"Lin\"]\nfor i, name in enumerate(names, 1):\n    print(i, name)\nids = dict(zip(names, [7, 9], strict=True))\neven = [x*x for x in range(8) if x%2 == 0]"
   ],
   [
    "Collections",
    "Sorting by a key",
    "sorted returns a new list. list.sort changes the original and returns None.",
    "rows = [(\"A\", 4), (\"B\", 9)]\ntop = sorted(rows, key=lambda r: r[1],\n             reverse=True)\nprint(top[0])  # ('B', 9)"
   ],
   [
    "Functions",
    "Arguments & defaults",
    "The star makes tax keyword-only. Avoid mutable defaults shared between calls.",
    "def total(*prices: float, tax=0.0):\n    return sum(prices) * (1 + tax)\n\nprint(total(10, 20, tax=0.1))  # 33.0"
   ],
   [
    "Functions",
    "Generators",
    "Yield one value at a time. Iterating consumes the generator.",
    "def squares(n):\n    for i in range(n):\n        yield i * i\n\ng = squares(4)\nprint(next(g), list(g))  # 0 [1, 4, 9]"
   ],
   [
    "Functions",
    "Data classes",
    "Generate an initializer and equality checks. A factory gives each instance its own list.",
    "from dataclasses import dataclass, field\n\n@dataclass\nclass Task:\n    title: str\n    tags: list[str] = field(default_factory=list)"
   ],
   [
    "Runtime",
    "Files & JSON",
    "Read UTF-8 text with pathlib. write_text replaces an existing file.",
    "from pathlib import Path\nimport json\n\np = Path(\"demo.json\")\np.write_text(json.dumps({\"id\": 7}), encoding=\"utf8\")\ndata = json.loads(p.read_text(encoding=\"utf8\"))"
   ],
   [
    "Runtime",
    "Exceptions",
    "Catch specific failures. The else block runs only after a successful try.",
    "try:\n    age = int(input(\"Age? \"))\nexcept ValueError:\n    print(\"Enter a whole number\")\nelse:\n    print(age)"
   ],
   [
    "Runtime",
    "Concurrent tasks",
    "Use gather for independent async operations. Run this entry point in a script.",
    "import asyncio\n\nasync def main():\n    jobs = [asyncio.sleep(1, i) for i in range(3)]\n    print(await asyncio.gather(*jobs))\n\nasyncio.run(main())"
   ],
   [
    "Runtime",
    "Virtual environments",
    "Run in a terminal. Activate with the command for your shell before installing packages.",
    "python -m venv .venv\n# PowerShell\n.venv\\Scripts\\Activate.ps1\n# Bash\nsource .venv/bin/activate\npython -m pip install requests"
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
   ],
   [
    "Text operations",
    "Count label characters",
    "Expected result: 8. Spaces count too.",
    "print(len(\"Tea time\"))"
   ],
   [
    "Text operations",
    "Extract a prefix",
    "Expected result: \"Tea\". Keep the first three letters.",
    "print(\"Tea time\"[:3])"
   ],
   [
    "Text operations",
    "Read a suffix",
    "Expected result: \"time\". Take four characters from the right.",
    "print(\"Tea time\"[-4:])"
   ],
   [
    "Text operations",
    "Pick a middle character",
    "Expected result: \"e\". PostgreSQL counts positions from one.",
    "print(\"Tea time\"[1])"
   ],
   [
    "Text operations",
    "Uppercase a code",
    "Expected result: \"TEA\". For locale-sensitive identifiers choose an explicit locale.",
    "print(\"tea\".upper())"
   ],
   [
    "Text operations",
    "Lowercase a tag",
    "Expected result: \"tea\". Normalize case before grouping tags.",
    "print(\"Tea\".lower())"
   ],
   [
    "Text operations",
    "Strip padding",
    "Expected result: \"tea\". Preserve internal spaces.",
    "print(\" tea \".strip())"
   ],
   [
    "Text operations",
    "Replace a token",
    "Expected result: \"Bed time\". Replace the leading word without changing the suffix.",
    "print(\"Tea time\".replace(\"Tea\",\"Bed\"))"
   ],
   [
    "Text operations",
    "Find a separator",
    "Expected result: 3. Normalize the result to a zero-based offset.",
    "print(\"Tea time\".index(\" \"))"
   ],
   [
    "Text operations",
    "Locate the last match",
    "Expected result: 7. The final e occurs at index seven.",
    "print(\"Tea time\".rindex(\"e\"))"
   ],
   [
    "Text operations",
    "Repeat a separator",
    "Expected result: \"----\". Build a short divider without a loop.",
    "print(\"-\"*4)"
   ],
   [
    "Text operations",
    "Pad an invoice ID",
    "Expected result: \"007\". Keep identifiers as text to preserve leading zeros.",
    "print(str(7).zfill(3))"
   ],
   [
    "Text operations",
    "Build a filename",
    "Expected result: \"tea.csv\". Join a stem with its extension.",
    "print(\"tea\"+\".csv\")"
   ],
   [
    "Text operations",
    "Interpolate a ticket number",
    "Expected result: \"ID-42\". Convert an integer to display text.",
    "print(f\"ID-{42}\")"
   ],
   [
    "Text operations",
    "Read an ASCII code",
    "Expected result: 65. Capital A maps to decimal 65.",
    "print(ord(\"A\"))"
   ],
   [
    "Text operations",
    "Decode an ASCII code",
    "Expected result: \"B\". Use a valid character value.",
    "print(chr(66))"
   ],
   [
    "Text operations",
    "Parse a signed integer",
    "Expected result: -12. Reject malformed input at a validation boundary.",
    "print(int(\"-12\"))"
   ],
   [
    "Text operations",
    "Parse hexadecimal",
    "Expected result: 255. FF is the maximum unsigned byte.",
    "print(int(\"FF\",16))"
   ],
   [
    "Text operations",
    "Print a hex color channel",
    "Expected result: \"ff\". Use lowercase hex for a CSS component.",
    "print(format(255,\"x\"))"
   ],
   [
    "Text operations",
    "Extract a username",
    "Expected result: \"ada\". Take text before the first delimiter.",
    "print(\"ada!x\".split(\"!\")[0])"
   ],
   [
    "Number operations",
    "Distance from zero",
    "Expected result: 17. Remove the sign of a difference.",
    "print(abs(-17))"
   ],
   [
    "Number operations",
    "Cap a batch size",
    "Expected result: 100. Prevent a request from exceeding 100.",
    "print(min(240,100))"
   ],
   [
    "Number operations",
    "Enforce a lower bound",
    "Expected result: 0. A stock count cannot fall below zero.",
    "print(max(-5,0))"
   ],
   [
    "Number operations",
    "Clamp a slider",
    "Expected result: 10. Restrict to the closed interval 0 through 10.",
    "print(max(0,min(12,10)))"
   ],
   [
    "Number operations",
    "Count pages",
    "Expected result: 4. A partial page still needs a slot.",
    "import math\nprint(math.ceil(31/10))"
   ],
   [
    "Number operations",
    "Floor negative coordinates",
    "Expected result: -3. Floor moves toward negative infinity.",
    "import math\nprint(math.floor(-2.2))"
   ],
   [
    "Number operations",
    "Truncate toward zero",
    "Expected result: -2. Drop fractional digits without rounding.",
    "print(int(-2.9))"
   ],
   [
    "Number operations",
    "Round a reading",
    "Expected result: 4. Halfway rounding policies differ across languages.",
    "print(round(3.8))"
   ],
   [
    "Number operations",
    "Square root",
    "Expected result: 9. Use a nonnegative area to find a square edge.",
    "import math\nprint(math.sqrt(81))"
   ],
   [
    "Number operations",
    "Exponential growth",
    "Expected result: 64. Double a quantity over six periods.",
    "print(2**6)"
   ],
   [
    "Number operations",
    "Decimal order",
    "Expected result: 3. Count powers of ten in a positive input.",
    "import math\nprint(math.log10(1000))"
   ],
   [
    "Number operations",
    "Find a bucket",
    "Expected result: 2. Modulo maps a positive ID into five partitions.",
    "print(37%5)"
   ],
   [
    "Number operations",
    "Normalize a negative index",
    "Expected result: 6. Wrap backward into a seven-day cycle.",
    "print((-1)%7)"
   ],
   [
    "Number operations",
    "Compute a midpoint",
    "Expected result: 15. Divide the difference before adding the lower bound.",
    "print(10+(20-10)//2)"
   ],
   [
    "Number operations",
    "Convert Celsius",
    "Expected result: 77. Use floating division for fractional temperatures.",
    "print(25*1.8+32)"
   ],
   [
    "Number operations",
    "Calculate a discount",
    "Expected result: 850. Work in cents and define rounding for fractional cents.",
    "print(1000*85//100)"
   ],
   [
    "Number operations",
    "Set a permission bit",
    "Expected result: 5. Bitwise OR keeps existing flags.",
    "print(4|1)"
   ],
   [
    "Number operations",
    "Mask low bits",
    "Expected result: 11. Keep only the last four bits.",
    "print(171 & 15)"
   ],
   [
    "Number operations",
    "Shift a bit left",
    "Expected result: 32. Create a mask at zero-based bit five.",
    "print(1<<5)"
   ],
   [
    "Number operations",
    "Extract a high byte",
    "Expected result: 18. Discard eight low bits from a positive 16-bit value.",
    "print(4660>>8)"
   ],
   [
    "Data checks",
    "Match a prefix",
    "Expected result: true. Use a case-sensitive comparison.",
    "print(\"Tea time\".startswith(\"Tea\"))"
   ],
   [
    "Data checks",
    "Match an extension",
    "Expected result: true. Validate the suffix separately from the file contents.",
    "print(\"data.csv\".endswith(\".csv\"))"
   ],
   [
    "Data checks",
    "Contains a phrase",
    "Expected result: true. Search for a literal substring.",
    "print(\"time\" in \"Tea time\")"
   ],
   [
    "Data checks",
    "Reject blank fields",
    "Expected result: false. Whitespace alone does not supply a name.",
    "print(bool(\"  \".strip()))"
   ],
   [
    "Data checks",
    "Exact string equality",
    "Expected result: false. Case differences matter here.",
    "print(\"Yes\"==\"yes\")"
   ],
   [
    "Data checks",
    "Compare normalized labels",
    "Expected result: true. Ignore ASCII case for this tag.",
    "print(\"RED\".casefold()==\"red\")"
   ],
   [
    "Data checks",
    "Check even parity",
    "Expected result: true. An even number has remainder zero.",
    "print(42%2==0)"
   ],
   [
    "Data checks",
    "Bound a port",
    "Expected result: true. Both endpoints are valid.",
    "print(1<=443<=65535)"
   ],
   [
    "Data checks",
    "Half-open interval",
    "Expected result: false. Exclude the first minute of the next window.",
    "print(0<=60<60)"
   ],
   [
    "Data checks",
    "Weekend rule",
    "Expected result: true. Number weekdays from Monday as one.",
    "print(7 in (6,7))"
   ],
   [
    "Data checks",
    "Test a feature flag",
    "Expected result: false. Check for a nonzero masked result.",
    "print((5&2)!=0)"
   ],
   [
    "Data checks",
    "Power of two",
    "Expected result: true. A positive power of two has exactly one set bit.",
    "print(16>0 and (16&15)==0)"
   ],
   [
    "Data checks",
    "Tolerance check",
    "Expected result: true. Allow a small absolute error near the expected value.",
    "print(abs(.1+.2-.3)<1e-8)"
   ],
   [
    "Data checks",
    "Check leap year",
    "Expected result: true. Century years need the additional 400-year rule.",
    "import calendar\nprint(calendar.isleap(2000))"
   ],
   [
    "Collections lab",
    "Count items",
    "Expected result: 4. Duplicate values still contribute to length.",
    "print(len([2,3,3,4]))"
   ],
   [
    "Collections lab",
    "Count unique IDs",
    "Expected result: 3. Collapse duplicates before counting.",
    "print(len(set([2,3,3,4])))"
   ],
   [
    "Collections lab",
    "Add a series",
    "Expected result: 10. Start the accumulator at zero.",
    "print(sum([2,3,5]))"
   ],
   [
    "Collections lab",
    "Count matching values",
    "Expected result: 2. Count occurrences rather than distinct keys.",
    "print([2,3,3,4].count(3))"
   ],
   [
    "Collections lab",
    "Check membership",
    "Expected result: false. Look for a missing ID.",
    "print(9 in [2,3,4])"
   ],
   [
    "Collections lab",
    "Read the first element",
    "Expected result: 8. Check for empty input before indexing.",
    "print([8,5,1][0])"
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
    "gcloud auth login\nexport PROJECT=\"your-project-id\"\nexport REGION=\"us-central1\"\ngcloud config set project \"$PROJECT\"\ngcloud config list"
   ],
   [
    "Setup",
    "Local application credentials",
    "Client libraries use Application Default Credentials. CLI login has a separate credential store.",
    "gcloud auth application-default login\ngcloud auth application-default set-quota-project \"$PROJECT\""
   ],
   [
    "Setup",
    "Inspect service APIs",
    "List enabled APIs before enabling services. Changes require Service Usage permissions.",
    "gcloud services list --enabled\ngcloud services enable run.googleapis.com \\\n  cloudbuild.googleapis.com \\\n  artifactregistry.googleapis.com"
   ],
   [
    "Setup",
    "Filter & format",
    "Use projections for readable output or value for scripts.",
    "gcloud compute instances list \\\n  --filter='status=RUNNING' \\\n  --format='table(name,zone.basename(),status)'"
   ],
   [
    "IAM",
    "Review access",
    "Flatten project bindings to find directly assigned roles. Inherited roles are separate.",
    "gcloud projects get-iam-policy \"$PROJECT\" \\\n  --flatten='bindings[].members' \\\n  --filter='bindings.members:user:you@example.com' \\\n  --format='table(bindings.role)'"
   ],
   [
    "IAM",
    "Service accounts",
    "Prefer an attached service account for workloads. Inspect identities before assigning roles.",
    "gcloud iam service-accounts list\ngcloud iam roles describe roles/run.invoker"
   ],
   [
    "Storage",
    "Inspect buckets",
    "Bucket names are globally unique. Replace the example name with an existing bucket.",
    "export BUCKET=\"gs://your-bucket\"\ngcloud storage buckets list\ngcloud storage buckets describe \"$BUCKET\"\ngcloud storage ls \"$BUCKET/\""
   ],
   [
    "Storage",
    "Copy objects",
    "Avoid replacing existing objects. Preview a sync before writing data.",
    "gcloud storage cp --no-clobber report.csv \"$BUCKET/\"\ngcloud storage rsync ./assets \"$BUCKET/assets\" \\\n  --recursive --dry-run"
   ],
   [
    "Storage",
    "BigQuery cost check",
    "A dry run estimates bytes processed. LIMIT alone may still scan the full table.",
    "bq query --use_legacy_sql=false --dry_run \\\n  'SELECT name, SUM(number) AS n\n   FROM `bigquery-public-data.usa_names.usa_1910_current`\n   GROUP BY name ORDER BY n DESC LIMIT 10'"
   ],
   [
    "Compute",
    "Inspect a VM",
    "A zone identifies the VM within a project. Regions contain multiple zones.",
    "gcloud compute zones list\ngcloud compute instances describe demo \\\n  --zone=us-central1-a \\\n  --format='yaml(status,machineType,networkInterfaces)'"
   ],
   [
    "Compute",
    "Cloud Run deployment",
    "From an app directory, build and deploy a private service. Builds, storage and traffic can incur charges.",
    "gcloud run deploy demo --source=. \\\n  --region=\"$REGION\" --no-allow-unauthenticated\ngcloud run services describe demo \\\n  --region=\"$REGION\" --format='value(status.url)'"
   ],
   [
    "Compute",
    "Review revisions",
    "Check traffic allocation before routing requests to a different revision.",
    "gcloud run revisions list --service=demo \\\n  --region=\"$REGION\"\ngcloud run services describe demo \\\n  --region=\"$REGION\" --format='yaml(status.traffic)'"
   ],
   [
    "Compute",
    "GKE context",
    "Getting credentials changes the active kubectl context. Verify it before issuing commands.",
    "gcloud container clusters list\ngcloud container clusters get-credentials demo \\\n  --region=\"$REGION\"\nkubectl config current-context\nkubectl get pods -A"
   ],
   [
    "Operations",
    "Read error logs",
    "Filter by resource and severity. Bound the time range and result count.",
    "gcloud logging read \\\n  'resource.type=\"cloud_run_revision\" AND severity>=ERROR' \\\n  --freshness=1h --limit=20 --format=json"
   ],
   [
    "Operations",
    "Pub/Sub inspection",
    "Topics receive messages. Each subscription tracks delivery and acknowledgements independently.",
    "gcloud pubsub topics list\ngcloud pubsub subscriptions describe demo-sub \\\n  --format='yaml(topic,ackDeadlineSeconds,retryPolicy)'"
   ],
   [
    "Operations",
    "Network inventory",
    "Inspect VPCs, regional subnets and firewall rules before troubleshooting connectivity.",
    "gcloud compute networks list\ngcloud compute networks subnets list\ngcloud compute firewall-rules list"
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
   ],
   [
    "Project operations",
    "Projects",
    "Find project IDs visible to the active identity.",
    "gcloud projects list --format='table(projectId,name)'"
   ],
   [
    "Project operations",
    "Billing link",
    "Verify that the project is linked to billing.",
    "gcloud billing projects describe \"$PROJECT\""
   ],
   [
    "Project operations",
    "Organization list",
    "Find organization IDs for resource hierarchy queries.",
    "gcloud organizations list"
   ],
   [
    "Project operations",
    "Folder children",
    "Inspect direct children of an organization.",
    "gcloud resource-manager folders list --organization=\"$ORG\""
   ],
   [
    "Project operations",
    "Project ancestry",
    "Trace inherited configuration through folders.",
    "gcloud projects get-ancestors \"$PROJECT\""
   ],
   [
    "Project operations",
    "Custom roles",
    "Find custom permission sets in one project.",
    "gcloud iam roles list --project=\"$PROJECT\""
   ],
   [
    "Project operations",
    "Service identities",
    "Review the disabled state of a workload identity.",
    "gcloud iam service-accounts describe \"$SA\""
   ],
   [
    "Project operations",
    "Build triggers",
    "Inspect configured automated builds.",
    "gcloud builds triggers list --region=\"$REGION\""
   ],
   [
    "Project operations",
    "Artifact repositories",
    "Check package formats and available storage locations.",
    "gcloud artifacts repositories list --location=\"$REGION\""
   ],
   [
    "Project operations",
    "Runtime diagnostics",
    "Locate the installed SDK.",
    "gcloud info --format='value(installation.sdk_root)'"
   ],
   [
    "VM operations",
    "CPU options",
    "Compare CPU and memory options.",
    "gcloud compute machine-types list --zones=us-central1-a"
   ],
   [
    "VM operations",
    "Disk inventory",
    "Identify persistent disks and attached users.",
    "gcloud compute disks list"
   ],
   [
    "VM operations",
    "Snapshot history",
    "Check recent disk recovery points.",
    "gcloud compute snapshots list --sort-by=~creationTimestamp --limit=10"
   ],
   [
    "VM operations",
    "Image families",
    "Find Debian images for new instances.",
    "gcloud compute images list --project=debian-cloud --no-standard-images"
   ],
   [
    "VM operations",
    "Reserved addresses",
    "Review static address utilization.",
    "gcloud compute addresses list"
   ],
   [
    "VM operations",
    "Instance templates",
    "Review available instance configurations.",
    "gcloud compute instance-templates list"
   ],
   [
    "VM operations",
    "Managed groups",
    "Compare target size and location.",
    "gcloud compute instance-groups managed list"
   ],
   [
    "VM operations",
    "Group members",
    "Check per-instance rollout actions.",
    "gcloud compute instance-groups managed list-instances demo --zone=us-central1-a"
   ],
   [
    "VM operations",
    "Regional quotas",
    "Check available regional capacity.",
    "gcloud compute regions describe \"$REGION\" --format='yaml(quotas)'"
   ],
   [
    "VM operations",
    "VM operations",
    "Locate unfinished compute operations.",
    "gcloud compute operations list --filter='status!=DONE'"
   ],
   [
    "Connectivity",
    "Route inventory",
    "Review next hops for the default network.",
    "gcloud compute routes list --filter='network:default'"
   ],
   [
    "Connectivity",
    "Traffic frontends",
    "Map forwarding rules to targets.",
    "gcloud compute forwarding-rules list"
   ],
   [
    "Connectivity",
    "Health probes",
    "Inspect backend check types.",
    "gcloud compute health-checks list"
   ],
   [
    "Connectivity",
    "Backend pools",
    "Find configured load balancer backends.",
    "gcloud compute backend-services list"
   ],
   [
    "Connectivity",
    "Backend status",
    "Check whether traffic can reach healthy endpoints.",
    "gcloud compute backend-services get-health demo --global"
   ],
   [
    "Connectivity",
    "URL routing",
    "Find host and path routing maps.",
    "gcloud compute url-maps list"
   ],
   [
    "Connectivity",
    "VPN state",
    "Review tunnel connectivity.",
    "gcloud compute vpn-tunnels list"
   ],
   [
    "Connectivity",
    "Cloud routers",
    "Locate regional routing configuration.",
    "gcloud compute routers list"
   ],
   [
    "Connectivity",
    "NAT status",
    "Inspect outbound translation settings.",
    "gcloud compute routers nats list --router=demo --region=\"$REGION\""
   ],
   [
    "Connectivity",
    "DNS records",
    "Review configured DNS records.",
    "gcloud dns record-sets list --zone=demo"
   ],
   [
    "Serverless",
    "Run services",
    "Find endpoints in one region.",
    "gcloud run services list --region=\"$REGION\""
   ],
   [
    "Serverless",
    "Job inventory",
    "Identify batch workloads.",
    "gcloud run jobs list --region=\"$REGION\""
   ],
   [
    "Serverless",
    "Job history",
    "Inspect recent execution failures.",
    "gcloud run jobs executions list --job=demo --region=\"$REGION\""
   ],
   [
    "Serverless",
    "Function inventory",
    "Check deployed function environments.",
    "gcloud functions list"
   ],
   [
    "Serverless",
    "Function runtime",
    "Verify the build runtime for a second-generation function.",
    "gcloud functions describe demo --gen2 --region=\"$REGION\" --format='value(buildConfig.runtime)'"
   ],
   [
    "Serverless",
    "Workflow definitions",
    "Locate orchestrated workflows.",
    "gcloud workflows list --location=\"$REGION\""
   ],
   [
    "Serverless",
    "Workflow history",
    "Review invocation outcomes.",
    "gcloud workflows executions list demo --location=\"$REGION\""
   ],
   [
    "Serverless",
    "Task queues",
    "Inspect dispatch and retry limits.",
    "gcloud tasks queues list --location=\"$REGION\""
   ],
   [
    "Serverless",
    "App Engine versions",
    "Find active versions and traffic allocation.",
    "gcloud app versions list"
   ],
   [
    "Serverless",
    "Event destinations",
    "Review event routing targets.",
    "gcloud eventarc triggers list --location=\"$REGION\""
   ],
   [
    "Managed data",
    "Database inventory",
    "Identify database engines and regions.",
    "gcloud sql instances list"
   ],
   [
    "Managed data",
    "SQL databases",
    "Check the logical databases on a server.",
    "gcloud sql databases list --instance=demo"
   ],
   [
    "Managed data",
    "SQL operations",
    "Find recent imports or changes.",
    "gcloud sql operations list --instance=demo --limit=10"
   ],
   [
    "Managed data",
    "Redis instances",
    "Inspect memory sizes and status.",
    "gcloud redis instances list --region=\"$REGION\""
   ],
   [
    "Managed data",
    "Firestore databases",
    "Review available document databases.",
    "gcloud firestore databases list"
   ],
   [
    "Managed data",
    "Compound indexes",
    "Inspect index build progress.",
    "gcloud firestore indexes composite list"
   ],
   [
    "Managed data",
    "Spanner instances",
    "Review provisioned capacity.",
    "gcloud spanner instances list"
   ],
   [
    "Managed data",
    "Object versions",
    "Inspect older generations in a versioned bucket.",
    "gcloud storage ls --all-versions \"$BUCKET/reports/\""
   ],
   [
    "Managed data",
    "Dataflow jobs",
    "Review running data pipelines.",
    "gcloud dataflow jobs list --region=\"$REGION\" --status=active"
   ],
   [
    "Managed data",
    "Dataproc clusters",
    "Identify provisioned Spark environments.",
    "gcloud dataproc clusters list --region=\"$REGION\""
   ],
   [
    "Observability",
    "Log buckets",
    "Check global retention destinations.",
    "gcloud logging buckets list --location=global"
   ],
   [
    "Observability",
    "Log sinks",
    "Review exports to storage and analytics services.",
    "gcloud logging sinks list"
   ],
   [
    "Observability",
    "Log metrics",
    "Find counters derived from log filters.",
    "gcloud logging metrics list"
   ],
   [
    "Observability",
    "Log names",
    "Identify a log name for a targeted query.",
    "gcloud logging logs list --limit=30"
   ],
   [
    "Observability",
    "Cluster upgrades",
    "Inspect available control plane and node versions.",
    "gcloud container get-server-config --region=\"$REGION\""
   ],
   [
    "Observability",
    "Container operations",
    "Find ongoing cluster changes.",
    "gcloud container operations list --region=\"$REGION\""
   ],
   [
    "Observability",
    "Node pools",
    "Inspect worker pool machine types.",
    "gcloud container node-pools list --cluster=demo --region=\"$REGION\""
   ],
   [
    "Observability",
    "Service health logs",
    "Investigate the highest priority events first.",
    "gcloud logging read 'severity>=CRITICAL' --freshness=24h --limit=5"
   ],
   [
    "Observability",
    "Pub/Sub schema list",
    "Review registered message formats.",
    "gcloud pubsub schemas list"
   ],
   [
    "Observability",
    "Topic subscriptions",
    "Identify consumers of a specific topic.",
    "gcloud pubsub topics list-subscriptions demo"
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
    "const user = { name: \"Ada\" };\nuser.name = \"Lin\";\nlet visits = 0;\nvisits++;\nconsole.log(0 === \"0\"); // false"
   ],
   [
    "Language",
    "Safe defaults",
    "Optional chaining stops on null or undefined. Nullish coalescing preserves zero and false.",
    "const settings = { audio: { volume: 0 } };\nconst level = settings.audio?.volume ?? 50;\nconsole.log(level); // 0"
   ],
   [
    "Language",
    "Destructuring & spread",
    "Rename fields during extraction. Spread creates a shallow copy.",
    "const item = { id: 7, price: 10 };\nconst { id: key, ...details } = item;\nconst sale = { ...item, price: 8 };\nconsole.log(key, details.price); // 7 10"
   ],
   [
    "Language",
    "Functions & closures",
    "A returned function retains access to variables from its enclosing scope.",
    "function counter(start = 0) {\n  return () => ++start;\n}\nconst next = counter(4);\nconsole.log(next(), next()); // 5 6"
   ],
   [
    "Language",
    "Template strings & regex",
    "Use interpolation for strings and capture groups for structured text.",
    "const tag = \"issue-42\";\nconst match = /^issue-(\\d+)$/.exec(tag);\nif (match) console.log(`Ticket #${match[1]}`);"
   ],
   [
    "Collections",
    "Filter, map & reduce",
    "Filter selects elements, map transforms them and reduce folds them into one value.",
    "const total = [1, 2, 3, 4]\n  .filter(n => n % 2 === 0)\n  .map(n => n * 10)\n  .reduce((sum, n) => sum + n, 0);\n// 60"
   ],
   [
    "Collections",
    "Find & test",
    "find can return undefined. some and every always return booleans.",
    "const scores = [7, 8, 10];\nscores.find(n => n > 7);  // 8\nscores.some(n => n < 5);  // false\nscores.every(n => n > 0); // true"
   ],
   [
    "Collections",
    "Numeric sorting",
    "Default sorting compares strings. Copy first to preserve input order.",
    "const values = [10, 2, 5];\nconst asc = [...values].sort((a, b) => a - b);\nconsole.log(asc.at(-1)); // 10"
   ],
   [
    "Collections",
    "Map & Set",
    "Use a Set for uniqueness and a Map for arbitrary keys.",
    "const ids = [...new Set([1, 1, 2])];\nconst counts = new Map();\nfor (const id of [1, 1, 2]) {\n  counts.set(id, (counts.get(id) ?? 0) + 1);\n}"
   ],
   [
    "Async",
    "Fetch JSON",
    "HTTP error responses still resolve. Check status before parsing.",
    "async function load(url, signal) {\n  const res = await fetch(url, { signal });\n  if (!res.ok) throw new Error(String(res.status));\n  return res.json();\n}"
   ],
   [
    "Async",
    "Parallel requests",
    "Use load from Fetch JSON in a module. Promise.all rejects on the first failure.",
    "try {\n  const [a, b] = await Promise.all([\n    load(\"/api/a\"), load(\"/api/b\")\n  ]);\n  console.log(a, b);\n} catch (err) { console.error(err); }"
   ],
   [
    "Async",
    "Cancellation",
    "Pass the same signal to related requests. Clear the timer on completion.",
    "const ctl = new AbortController();\nconst timer = setTimeout(() => ctl.abort(), 5000);\nload(\"/api/items\", ctl.signal)\n  .then(console.log)\n  .catch(console.error)\n  .finally(() => clearTimeout(timer));"
   ],
   [
    "Browser",
    "Event delegation",
    "Listen on a parent to handle buttons added later. closest handles nested icons.",
    "document.querySelector(\"#list\")\n  ?.addEventListener(\"click\", event => {\n    const btn = event.target.closest(\"button[data-id]\");\n    if (btn) console.log(btn.dataset.id);\n  });"
   ],
   [
    "Browser",
    "Create DOM nodes",
    "Use textContent to render plain text safely.",
    "const li = document.createElement(\"li\");\nli.textContent = \"<example>\";\ndocument.querySelector(\"ul\")?.append(li);"
   ],
   [
    "Browser",
    "Local storage",
    "Values are strings. Handle malformed data and storage restrictions.",
    "try {\n  localStorage.setItem(\"tags\", JSON.stringify([\"js\"]));\n  const tags = JSON.parse(localStorage.getItem(\"tags\") ?? \"[]\");\n  console.log(tags);\n} catch (err) { console.warn(err); }"
   ],
   [
    "Browser",
    "ES modules",
    "Put exports and imports in separate files. Load the entry script with type=\"module\".",
    "// math.js\nexport const double = n => n * 2;\n// app.js\nimport { double } from \"./math.js\";\nconsole.log(double(4));"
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
   ],
   [
    "Text operations",
    "Count label characters",
    "Expected result: 8. Spaces count too.",
    "console.log(\"Tea time\".length);"
   ],
   [
    "Text operations",
    "Extract a prefix",
    "Expected result: \"Tea\". Keep the first three letters.",
    "console.log(\"Tea time\".slice(0,3));"
   ],
   [
    "Text operations",
    "Read a suffix",
    "Expected result: \"time\". Take four characters from the right.",
    "console.log(\"Tea time\".slice(-4));"
   ],
   [
    "Text operations",
    "Pick a middle character",
    "Expected result: \"e\". PostgreSQL counts positions from one.",
    "console.log(\"Tea time\"[1]);"
   ],
   [
    "Text operations",
    "Uppercase a code",
    "Expected result: \"TEA\". For locale-sensitive identifiers choose an explicit locale.",
    "console.log(\"tea\".toUpperCase());"
   ],
   [
    "Text operations",
    "Lowercase a tag",
    "Expected result: \"tea\". Normalize case before grouping tags.",
    "console.log(\"Tea\".toLowerCase());"
   ],
   [
    "Text operations",
    "Strip padding",
    "Expected result: \"tea\". Preserve internal spaces.",
    "console.log(\" tea \".trim());"
   ],
   [
    "Text operations",
    "Replace a token",
    "Expected result: \"Bed time\". Replace the leading word without changing the suffix.",
    "console.log(\"Tea time\".replace(\"Tea\",\"Bed\"));"
   ],
   [
    "Text operations",
    "Find a separator",
    "Expected result: 3. Normalize the result to a zero-based offset.",
    "console.log(\"Tea time\".indexOf(\" \"));"
   ],
   [
    "Text operations",
    "Locate the last match",
    "Expected result: 7. The final e occurs at index seven.",
    "console.log(\"Tea time\".lastIndexOf(\"e\"));"
   ],
   [
    "Text operations",
    "Repeat a separator",
    "Expected result: \"----\". Build a short divider without a loop.",
    "console.log(\"-\".repeat(4));"
   ],
   [
    "Text operations",
    "Pad an invoice ID",
    "Expected result: \"007\". Keep identifiers as text to preserve leading zeros.",
    "console.log(String(7).padStart(3,\"0\"));"
   ],
   [
    "Text operations",
    "Build a filename",
    "Expected result: \"tea.csv\". Join a stem with its extension.",
    "console.log(\"tea\"+\".csv\");"
   ],
   [
    "Text operations",
    "Interpolate a ticket number",
    "Expected result: \"ID-42\". Convert an integer to display text.",
    "console.log(\"ID-\"+42);"
   ],
   [
    "Text operations",
    "Read an ASCII code",
    "Expected result: 65. Capital A maps to decimal 65.",
    "console.log(\"A\".charCodeAt(0));"
   ],
   [
    "Text operations",
    "Decode an ASCII code",
    "Expected result: \"B\". Use a valid character value.",
    "console.log(String.fromCharCode(66));"
   ],
   [
    "Text operations",
    "Parse a signed integer",
    "Expected result: -12. Reject malformed input at a validation boundary.",
    "console.log(Number(\"-12\"));"
   ],
   [
    "Text operations",
    "Parse hexadecimal",
    "Expected result: 255. FF is the maximum unsigned byte.",
    "console.log(parseInt(\"FF\",16));"
   ],
   [
    "Text operations",
    "Print a hex color channel",
    "Expected result: \"ff\". Use lowercase hex for a CSS component.",
    "console.log((255).toString(16));"
   ],
   [
    "Text operations",
    "Extract a username",
    "Expected result: \"ada\". Take text before the first delimiter.",
    "console.log(\"ada!x\".split(\"!\")[0]);"
   ],
   [
    "Number operations",
    "Distance from zero",
    "Expected result: 17. Remove the sign of a difference.",
    "console.log(Math.abs(-17));"
   ],
   [
    "Number operations",
    "Cap a batch size",
    "Expected result: 100. Prevent a request from exceeding 100.",
    "console.log(Math.min(240,100));"
   ],
   [
    "Number operations",
    "Enforce a lower bound",
    "Expected result: 0. A stock count cannot fall below zero.",
    "console.log(Math.max(-5,0));"
   ],
   [
    "Number operations",
    "Clamp a slider",
    "Expected result: 10. Restrict to the closed interval 0 through 10.",
    "console.log(Math.max(0,Math.min(12,10)));"
   ],
   [
    "Number operations",
    "Count pages",
    "Expected result: 4. A partial page still needs a slot.",
    "console.log(Math.ceil(31/10));"
   ],
   [
    "Number operations",
    "Floor negative coordinates",
    "Expected result: -3. Floor moves toward negative infinity.",
    "console.log(Math.floor(-2.2));"
   ],
   [
    "Number operations",
    "Truncate toward zero",
    "Expected result: -2. Drop fractional digits without rounding.",
    "console.log(Math.trunc(-2.9));"
   ],
   [
    "Number operations",
    "Round a reading",
    "Expected result: 4. Halfway rounding policies differ across languages.",
    "console.log(Math.round(3.8));"
   ],
   [
    "Number operations",
    "Square root",
    "Expected result: 9. Use a nonnegative area to find a square edge.",
    "console.log(Math.sqrt(81));"
   ],
   [
    "Number operations",
    "Exponential growth",
    "Expected result: 64. Double a quantity over six periods.",
    "console.log(2**6);"
   ],
   [
    "Number operations",
    "Decimal order",
    "Expected result: 3. Count powers of ten in a positive input.",
    "console.log(Math.log10(1000));"
   ],
   [
    "Number operations",
    "Find a bucket",
    "Expected result: 2. Modulo maps a positive ID into five partitions.",
    "console.log(37%5);"
   ],
   [
    "Number operations",
    "Normalize a negative index",
    "Expected result: 6. Wrap backward into a seven-day cycle.",
    "console.log(((-1%7)+7)%7);"
   ],
   [
    "Number operations",
    "Compute a midpoint",
    "Expected result: 15. Divide the difference before adding the lower bound.",
    "console.log(10+(20-10)/2);"
   ],
   [
    "Number operations",
    "Convert Celsius",
    "Expected result: 77. Use floating division for fractional temperatures.",
    "console.log(25*1.8+32);"
   ],
   [
    "Number operations",
    "Calculate a discount",
    "Expected result: 850. Work in cents and define rounding for fractional cents.",
    "console.log(1000*85/100);"
   ],
   [
    "Number operations",
    "Set a permission bit",
    "Expected result: 5. Bitwise OR keeps existing flags.",
    "console.log(4|1);"
   ],
   [
    "Number operations",
    "Mask low bits",
    "Expected result: 11. Keep only the last four bits.",
    "console.log(171 & 15);"
   ],
   [
    "Number operations",
    "Shift a bit left",
    "Expected result: 32. Create a mask at zero-based bit five.",
    "console.log(1<<5);"
   ],
   [
    "Number operations",
    "Extract a high byte",
    "Expected result: 18. Discard eight low bits from a positive 16-bit value.",
    "console.log(4660>>8);"
   ],
   [
    "Data checks",
    "Match a prefix",
    "Expected result: true. Use a case-sensitive comparison.",
    "console.log(\"Tea time\".startsWith(\"Tea\"));"
   ],
   [
    "Data checks",
    "Match an extension",
    "Expected result: true. Validate the suffix separately from the file contents.",
    "console.log(\"data.csv\".endsWith(\".csv\"));"
   ],
   [
    "Data checks",
    "Contains a phrase",
    "Expected result: true. Search for a literal substring.",
    "console.log(\"Tea time\".includes(\"time\"));"
   ],
   [
    "Data checks",
    "Reject blank fields",
    "Expected result: false. Whitespace alone does not supply a name.",
    "console.log(Boolean(\"  \".trim()));"
   ],
   [
    "Data checks",
    "Exact string equality",
    "Expected result: false. Case differences matter here.",
    "console.log(\"Yes\"===\"yes\");"
   ],
   [
    "Data checks",
    "Compare normalized labels",
    "Expected result: true. Ignore ASCII case for this tag.",
    "console.log(\"RED\".toLowerCase()===\"red\");"
   ],
   [
    "Data checks",
    "Check even parity",
    "Expected result: true. An even number has remainder zero.",
    "console.log(42%2===0);"
   ],
   [
    "Data checks",
    "Bound a port",
    "Expected result: true. Both endpoints are valid.",
    "console.log(443>=1 && 443<=65535);"
   ],
   [
    "Data checks",
    "Half-open interval",
    "Expected result: false. Exclude the first minute of the next window.",
    "console.log(0<=60 && 60<60);"
   ],
   [
    "Data checks",
    "Weekend rule",
    "Expected result: true. Number weekdays from Monday as one.",
    "console.log([6,7].includes(7));"
   ],
   [
    "Data checks",
    "Test a feature flag",
    "Expected result: false. Check for a nonzero masked result.",
    "console.log((5&2)!==0);"
   ],
   [
    "Data checks",
    "Power of two",
    "Expected result: true. A positive power of two has exactly one set bit.",
    "console.log(16>0 && (16&15)===0);"
   ],
   [
    "Data checks",
    "Tolerance check",
    "Expected result: true. Allow a small absolute error near the expected value.",
    "console.log(Math.abs(.1+.2-.3)<1e-8);"
   ],
   [
    "Data checks",
    "Check leap year",
    "Expected result: true. Century years need the additional 400-year rule.",
    "console.log(new Date(Date.UTC(2000,1,29)).getUTCMonth()===1);"
   ],
   [
    "Collections lab",
    "Count items",
    "Expected result: 4. Duplicate values still contribute to length.",
    "console.log([2,3,3,4].length);"
   ],
   [
    "Collections lab",
    "Count unique IDs",
    "Expected result: 3. Collapse duplicates before counting.",
    "console.log(new Set([2,3,3,4]).size);"
   ],
   [
    "Collections lab",
    "Add a series",
    "Expected result: 10. Start the accumulator at zero.",
    "console.log([2,3,5].reduce((a,b)=>a+b,0));"
   ],
   [
    "Collections lab",
    "Count matching values",
    "Expected result: 2. Count occurrences rather than distinct keys.",
    "console.log([2,3,3,4].filter(x=>x===3).length);"
   ],
   [
    "Collections lab",
    "Check membership",
    "Expected result: false. Look for a missing ID.",
    "console.log([2,3,4].includes(9));"
   ],
   [
    "Collections lab",
    "Read the first element",
    "Expected result: 8. Check for empty input before indexing.",
    "console.log([8,5,1][0]);"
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
    "dotnet --list-sdks\ndotnet new console -n Demo\ncd Demo\ndotnet build\ndotnet run"
   ],
   [
    "CLI",
    "Packages & publishing",
    "Run from the project folder. A framework-dependent build needs the runtime on the host.",
    "dotnet add package Dapper\ndotnet list package\ndotnet publish -c Release --self-contained false"
   ],
   [
    "C#",
    "Types & interpolation",
    "Use decimal for base-ten amounts. Currency formatting follows the current culture.",
    "var name = \"Ada\";\nint quantity = 3;\ndecimal price = 4.50m;\nConsole.WriteLine($\"{name}: {price * quantity:C2}\");"
   ],
   [
    "C#",
    "Nullable values",
    "TryParse avoids exceptions for invalid input. The fallback handles missing text.",
    "string? raw = Console.ReadLine();\nint count = int.TryParse(raw, out var n) ? n : 0;\nConsole.WriteLine(raw?.Trim() ?? \"Missing\");"
   ],
   [
    "C#",
    "Switch expressions",
    "Patterns are evaluated in order. The discard handles remaining inputs.",
    "static string Band(int n) => n switch\n{\n    < 0 or > 100 => \"Invalid\",\n    >= 80 => \"High\",\n    _ => \"Standard\"\n};"
   ],
   [
    "C#",
    "Records & copies",
    "Records compare by value. A with expression makes a shallow copy.",
    "var a = new Product(\"Tea\", 5m);\nvar b = a with { Price = 4m };\nConsole.WriteLine(a == b); // False\n\nrecord Product(string Name, decimal Price);"
   ],
   [
    "Data",
    "Lists & dictionaries",
    "Collection expressions need a target type. TryGetValue combines lookup and presence testing.",
    "List<int> ids = [3, 5, 8];\nids.Add(13);\nvar names = new Dictionary<int, string> { [3] = \"Ada\" };\nif (names.TryGetValue(3, out var name))\n    Console.WriteLine(name);"
   ],
   [
    "Data",
    "LINQ pipelines",
    "Where and Select defer execution. ToArray materializes the results.",
    "int[] values = [1, 4, 3, 2];\nvar result = values.Where(x => x > 1)\n    .OrderByDescending(x => x)\n    .Select(x => x * 10)\n    .ToArray(); // 40, 30, 20"
   ],
   [
    "Data",
    "Group & aggregate",
    "GroupBy partitions values by key. Count operates on each group.",
    "string[] tags = [\"web\", \"api\", \"web\"];\nvar counts = tags.GroupBy(x => x)\n    .ToDictionary(g => g.Key, g => g.Count());\nConsole.WriteLine(counts[\"web\"]); // 2"
   ],
   [
    "Data",
    "JSON round trip",
    "Deserialize can return null. Use the same naming options in both directions.",
    "using System.Text.Json;\nvar json = JsonSerializer.Serialize(new[] { 1, 2 });\nvar ids = JsonSerializer.Deserialize<int[]>(json);\nConsole.WriteLine(ids?.Length);"
   ],
   [
    "Async",
    "Files & exceptions",
    "Catch specific I/O failures. Await releases the caller while the operation is pending.",
    "try {\n    var text = await File.ReadAllTextAsync(\"data.txt\");\n    Console.WriteLine(text);\n} catch (IOException e) {\n    Console.Error.WriteLine(e.Message);\n}"
   ],
   [
    "Async",
    "Cancellation & concurrency",
    "Pass the token through to each operation. Dispose the source when finished.",
    "using var cts = new CancellationTokenSource(3000);\nawait Task.WhenAll(\n    Task.Delay(100, cts.Token),\n    Task.Delay(200, cts.Token));"
   ],
   [
    "Web",
    "Minimal API",
    "Use dotnet new web and replace Program.cs. A route constraint accepts integer IDs.",
    "var builder = WebApplication.CreateBuilder(args);\nvar app = builder.Build();\napp.MapGet(\"/items/{id:int}\", (int id) =>\n    Results.Ok(new { id }));\napp.Run();"
   ],
   [
    "Web",
    "Dependency injection",
    "Register before Build. Scoped services live for one request. Singletons span requests.",
    "builder.Services.AddSingleton<TimeProvider>(TimeProvider.System);\n// After Build, before Run\napp.MapGet(\"/now\", (TimeProvider clock) =>\n    clock.GetUtcNow());"
   ],
   [
    "Web",
    "HTTP client factory",
    "Register the factory before Build. Pass request cancellation through to outbound calls.",
    "builder.Services.AddHttpClient();\n// After Build, before Run\napp.MapGet(\"/example\", async (IHttpClientFactory f,\n    CancellationToken ct) => await f.CreateClient()\n    .GetStringAsync(\"https://example.com\", ct));"
   ],
   [
    "Web",
    "Unit tests",
    "Create a test project with dotnet new xunit. Run dotnet test in its folder.",
    "using Xunit;\npublic class MathTests {\n    [Theory]\n    [InlineData(-2, 2)]\n    [InlineData(0, 0)]\n    public void Absolute(int x, int expected) =>\n        Assert.Equal(expected, Math.Abs(x));\n}"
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
   ],
   [
    "Text operations",
    "Count label characters",
    "Expected result: 8. Spaces count too.",
    "Console.WriteLine(\"Tea time\".Length);"
   ],
   [
    "Text operations",
    "Extract a prefix",
    "Expected result: \"Tea\". Keep the first three letters.",
    "Console.WriteLine(\"Tea time\".Substring(0,3));"
   ],
   [
    "Text operations",
    "Read a suffix",
    "Expected result: \"time\". Take four characters from the right.",
    "Console.WriteLine(\"Tea time\".Substring(4));"
   ],
   [
    "Text operations",
    "Pick a middle character",
    "Expected result: \"e\". PostgreSQL counts positions from one.",
    "Console.WriteLine(\"Tea time\"[1]);"
   ],
   [
    "Text operations",
    "Uppercase a code",
    "Expected result: \"TEA\". For locale-sensitive identifiers choose an explicit locale.",
    "Console.WriteLine(\"tea\".ToUpperInvariant());"
   ],
   [
    "Text operations",
    "Lowercase a tag",
    "Expected result: \"tea\". Normalize case before grouping tags.",
    "Console.WriteLine(\"Tea\".ToLowerInvariant());"
   ],
   [
    "Text operations",
    "Strip padding",
    "Expected result: \"tea\". Preserve internal spaces.",
    "Console.WriteLine(\" tea \".Trim());"
   ],
   [
    "Text operations",
    "Replace a token",
    "Expected result: \"Bed time\". Replace the leading word without changing the suffix.",
    "Console.WriteLine(\"Tea time\".Replace(\"Tea\",\"Bed\"));"
   ],
   [
    "Text operations",
    "Find a separator",
    "Expected result: 3. Normalize the result to a zero-based offset.",
    "Console.WriteLine(\"Tea time\".IndexOf(' '));"
   ],
   [
    "Text operations",
    "Locate the last match",
    "Expected result: 7. The final e occurs at index seven.",
    "Console.WriteLine(\"Tea time\".LastIndexOf('e'));"
   ],
   [
    "Text operations",
    "Repeat a separator",
    "Expected result: \"----\". Build a short divider without a loop.",
    "Console.WriteLine(new string('-',4));"
   ],
   [
    "Text operations",
    "Pad an invoice ID",
    "Expected result: \"007\". Keep identifiers as text to preserve leading zeros.",
    "Console.WriteLine(7.ToString(\"D3\"));"
   ],
   [
    "Text operations",
    "Build a filename",
    "Expected result: \"tea.csv\". Join a stem with its extension.",
    "Console.WriteLine(string.Concat(\"tea\",\".csv\"));"
   ],
   [
    "Text operations",
    "Interpolate a ticket number",
    "Expected result: \"ID-42\". Convert an integer to display text.",
    "Console.WriteLine(\"ID-\"+42);"
   ],
   [
    "Text operations",
    "Read an ASCII code",
    "Expected result: 65. Capital A maps to decimal 65.",
    "Console.WriteLine((int)'A');"
   ],
   [
    "Text operations",
    "Decode an ASCII code",
    "Expected result: \"B\". Use a valid character value.",
    "Console.WriteLine((char)66);"
   ],
   [
    "Text operations",
    "Parse a signed integer",
    "Expected result: -12. Reject malformed input at a validation boundary.",
    "Console.WriteLine(int.Parse(\"-12\"));"
   ],
   [
    "Text operations",
    "Parse hexadecimal",
    "Expected result: 255. FF is the maximum unsigned byte.",
    "Console.WriteLine(Convert.ToInt32(\"FF\",16));"
   ],
   [
    "Text operations",
    "Print a hex color channel",
    "Expected result: \"ff\". Use lowercase hex for a CSS component.",
    "Console.WriteLine(255.ToString(\"x\"));"
   ],
   [
    "Text operations",
    "Extract a username",
    "Expected result: \"ada\". Take text before the first delimiter.",
    "Console.WriteLine(\"ada!x\".Split('!')[0]);"
   ],
   [
    "Number operations",
    "Distance from zero",
    "Expected result: 17. Remove the sign of a difference.",
    "Console.WriteLine(Math.Abs(-17));"
   ],
   [
    "Number operations",
    "Cap a batch size",
    "Expected result: 100. Prevent a request from exceeding 100.",
    "Console.WriteLine(Math.Min(240,100));"
   ],
   [
    "Number operations",
    "Enforce a lower bound",
    "Expected result: 0. A stock count cannot fall below zero.",
    "Console.WriteLine(Math.Max(-5,0));"
   ],
   [
    "Number operations",
    "Clamp a slider",
    "Expected result: 10. Restrict to the closed interval 0 through 10.",
    "Console.WriteLine(Math.Clamp(12,0,10));"
   ],
   [
    "Number operations",
    "Count pages",
    "Expected result: 4. A partial page still needs a slot.",
    "Console.WriteLine(Math.Ceiling(31/10.0));"
   ],
   [
    "Number operations",
    "Floor negative coordinates",
    "Expected result: -3. Floor moves toward negative infinity.",
    "Console.WriteLine(Math.Floor(-2.2));"
   ],
   [
    "Number operations",
    "Truncate toward zero",
    "Expected result: -2. Drop fractional digits without rounding.",
    "Console.WriteLine(Math.Truncate(-2.9));"
   ],
   [
    "Number operations",
    "Round a reading",
    "Expected result: 4. Halfway rounding policies differ across languages.",
    "Console.WriteLine(Math.Round(3.8));"
   ],
   [
    "Number operations",
    "Square root",
    "Expected result: 9. Use a nonnegative area to find a square edge.",
    "Console.WriteLine(Math.Sqrt(81));"
   ],
   [
    "Number operations",
    "Exponential growth",
    "Expected result: 64. Double a quantity over six periods.",
    "Console.WriteLine(Math.Pow(2,6));"
   ],
   [
    "Number operations",
    "Decimal order",
    "Expected result: 3. Count powers of ten in a positive input.",
    "Console.WriteLine(Math.Log10(1000));"
   ],
   [
    "Number operations",
    "Find a bucket",
    "Expected result: 2. Modulo maps a positive ID into five partitions.",
    "Console.WriteLine(37%5);"
   ],
   [
    "Number operations",
    "Normalize a negative index",
    "Expected result: 6. Wrap backward into a seven-day cycle.",
    "Console.WriteLine(((-1%7)+7)%7);"
   ],
   [
    "Number operations",
    "Compute a midpoint",
    "Expected result: 15. Divide the difference before adding the lower bound.",
    "Console.WriteLine(10+(20-10)/2);"
   ],
   [
    "Number operations",
    "Convert Celsius",
    "Expected result: 77. Use floating division for fractional temperatures.",
    "Console.WriteLine(25*1.8+32);"
   ],
   [
    "Number operations",
    "Calculate a discount",
    "Expected result: 850. Work in cents and define rounding for fractional cents.",
    "Console.WriteLine(1000*85/100);"
   ],
   [
    "Number operations",
    "Set a permission bit",
    "Expected result: 5. Bitwise OR keeps existing flags.",
    "Console.WriteLine(4|1);"
   ],
   [
    "Number operations",
    "Mask low bits",
    "Expected result: 11. Keep only the last four bits.",
    "Console.WriteLine(171 & 15);"
   ],
   [
    "Number operations",
    "Shift a bit left",
    "Expected result: 32. Create a mask at zero-based bit five.",
    "Console.WriteLine(1<<5);"
   ],
   [
    "Number operations",
    "Extract a high byte",
    "Expected result: 18. Discard eight low bits from a positive 16-bit value.",
    "Console.WriteLine(4660>>8);"
   ],
   [
    "Data checks",
    "Match a prefix",
    "Expected result: true. Use a case-sensitive comparison.",
    "Console.WriteLine(\"Tea time\".StartsWith(\"Tea\",StringComparison.Ordinal));"
   ],
   [
    "Data checks",
    "Match an extension",
    "Expected result: true. Validate the suffix separately from the file contents.",
    "Console.WriteLine(\"data.csv\".EndsWith(\".csv\",StringComparison.Ordinal));"
   ],
   [
    "Data checks",
    "Contains a phrase",
    "Expected result: true. Search for a literal substring.",
    "Console.WriteLine(\"Tea time\".Contains(\"time\"));"
   ],
   [
    "Data checks",
    "Reject blank fields",
    "Expected result: false. Whitespace alone does not supply a name.",
    "Console.WriteLine(!string.IsNullOrWhiteSpace(\"  \"));"
   ],
   [
    "Data checks",
    "Exact string equality",
    "Expected result: false. Case differences matter here.",
    "Console.WriteLine(\"Yes\"==\"yes\");"
   ],
   [
    "Data checks",
    "Compare normalized labels",
    "Expected result: true. Ignore ASCII case for this tag.",
    "Console.WriteLine(string.Equals(\"RED\",\"red\",StringComparison.OrdinalIgnoreCase));"
   ],
   [
    "Data checks",
    "Check even parity",
    "Expected result: true. An even number has remainder zero.",
    "Console.WriteLine(42%2==0);"
   ],
   [
    "Data checks",
    "Bound a port",
    "Expected result: true. Both endpoints are valid.",
    "Console.WriteLine(443 is >=1 and <=65535);"
   ],
   [
    "Data checks",
    "Half-open interval",
    "Expected result: false. Exclude the first minute of the next window.",
    "Console.WriteLine(60>=0 && 60<60);"
   ],
   [
    "Data checks",
    "Weekend rule",
    "Expected result: true. Number weekdays from Monday as one.",
    "Console.WriteLine(7 is 6 or 7);"
   ],
   [
    "Data checks",
    "Test a feature flag",
    "Expected result: false. Check for a nonzero masked result.",
    "Console.WriteLine((5&2)!=0);"
   ],
   [
    "Data checks",
    "Power of two",
    "Expected result: true. A positive power of two has exactly one set bit.",
    "Console.WriteLine(16>0 && (16&15)==0);"
   ],
   [
    "Data checks",
    "Tolerance check",
    "Expected result: true. Allow a small absolute error near the expected value.",
    "Console.WriteLine(Math.Abs(.1+.2-.3)<1e-8);"
   ],
   [
    "Data checks",
    "Check leap year",
    "Expected result: true. Century years need the additional 400-year rule.",
    "Console.WriteLine(DateTime.IsLeapYear(2000));"
   ],
   [
    "Collections lab",
    "Count items",
    "Expected result: 4. Duplicate values still contribute to length.",
    "Console.WriteLine(new[]{2,3,3,4}.Length);"
   ],
   [
    "Collections lab",
    "Count unique IDs",
    "Expected result: 3. Collapse duplicates before counting.",
    "Console.WriteLine(new[]{2,3,3,4}.Distinct().Count());"
   ],
   [
    "Collections lab",
    "Add a series",
    "Expected result: 10. Start the accumulator at zero.",
    "Console.WriteLine(new[]{2,3,5}.Sum());"
   ],
   [
    "Collections lab",
    "Count matching values",
    "Expected result: 2. Count occurrences rather than distinct keys.",
    "Console.WriteLine(new[]{2,3,3,4}.Count(x=>x==3));"
   ],
   [
    "Collections lab",
    "Check membership",
    "Expected result: false. Look for a missing ID.",
    "Console.WriteLine(new[]{2,3,4}.Contains(9));"
   ],
   [
    "Collections lab",
    "Read the first element",
    "Expected result: 8. Check for empty input before indexing.",
    "Console.WriteLine(new[]{8,5,1}[0]);"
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
    "*, *::before, *::after {\n  box-sizing: border-box;\n}\nbody { margin: 0; }"
   ],
   [
    "Foundations",
    "Custom properties",
    "Variables inherit by default. Override them locally and supply fallbacks at the point of use.",
    ":root { --ink: #111; --paper: white; }\n.dark { --ink: white; --paper: #111; }\narticle {\n  color: var(--ink, black);\n  background: var(--paper);\n}"
   ],
   [
    "Foundations",
    "Selectors",
    "The child combinator matches direct children. :has selects a parent by its contents.",
    "nav > a:hover { text-decoration: underline; }\nli:nth-child(odd) { background: #eee; }\nlabel:has(input:checked) { font-weight: 700; }"
   ],
   [
    "Foundations",
    "Cascade layers",
    "For normal declarations, later layers win over earlier ones. Unlayered rules outrank both.",
    "@layer base, components;\n@layer base { #menu a { color: gray; } }\n@layer components { .link { color: black; } }"
   ],
   [
    "Layout",
    "Flex rows",
    "Use the main axis for distribution and the cross axis for alignment.",
    ".toolbar {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: 1rem;\n}"
   ],
   [
    "Layout",
    "Auto-fitting grid",
    "Fit as many tracks as possible. The inner minimum prevents overflow on narrow screens.",
    ".gallery {\n  display: grid;\n  grid-template-columns:\n    repeat(auto-fit, minmax(min(16rem, 100%), 1fr));\n  gap: 1rem;\n}"
   ],
   [
    "Layout",
    "Centering",
    "Grid centers a single child on both axes. Dynamic viewport units follow browser chrome.",
    ".screen {\n  min-height: 100dvh;\n  display: grid;\n  place-items: center;\n}"
   ],
   [
    "Layout",
    "Positioning",
    "Absolute elements use a positioned ancestor. Sticky elements follow the nearest scrolling ancestor.",
    ".frame { position: relative; }\n.badge { position: absolute; inset: 1rem 1rem auto auto; }\nheader { position: sticky; top: 0; z-index: 2; }"
   ],
   [
    "Responsive",
    "Fluid sizing",
    "Clamp a preferred value between a lower and upper bound.",
    "h1 { font-size: clamp(2rem, 1rem + 4vw, 5rem); }\nmain {\n  width: min(72rem, 100% - 2rem);\n  margin-inline: auto;\n}"
   ],
   [
    "Responsive",
    "Media queries",
    "Start with one column. Add a sidebar only when the viewport allows it.",
    ".page { display: grid; gap: 2rem; }\n@media (min-width: 60rem) {\n  .page { grid-template-columns: 14rem minmax(0, 1fr); }\n}"
   ],
   [
    "Responsive",
    "Container queries",
    "Style descendants based on the width available within a component.",
    ".slot { container-type: inline-size; }\n@container (min-width: 30rem) {\n  .card { display: flex; }\n}"
   ],
   [
    "Responsive",
    "Image crops",
    "Cover fills the reserved rectangle. Object position controls which part remains visible.",
    "img.cover {\n  width: 100%;\n  aspect-ratio: 16 / 9;\n  object-fit: cover;\n  object-position: center 30%;\n}"
   ],
   [
    "Details",
    "Readable text",
    "Limit line length and allow long URLs to break.",
    ".prose {\n  max-width: 65ch;\n  line-height: 1.6;\n  overflow-wrap: anywhere;\n}"
   ],
   [
    "Details",
    "Truncation",
    "A single-line ellipsis needs constrained width. Keep the full text accessible.",
    ".title {\n  min-width: 0;\n  overflow: hidden;\n  white-space: nowrap;\n  text-overflow: ellipsis;\n}"
   ],
   [
    "Details",
    "Keyboard focus",
    "Use an offset outline that contrasts with its surroundings.",
    ":where(a, button, input):focus-visible {\n  outline: 3px solid currentColor;\n  outline-offset: 4px;\n}"
   ],
   [
    "Details",
    "Reduced motion",
    "Opt into movement only when the user allows it.",
    "@media (prefers-reduced-motion: no-preference) {\n  .tile { transition: transform 180ms ease; }\n  .tile:hover { transform: translateY(-3px); }\n}"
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
   ],
   [
    "Page structure",
    "Article column",
    "Keep long prose near 65 characters per line for easier reading. Apply .sample to the article element.",
    ".sample {\n  max-width:65ch;\n  margin-inline:auto;\n}"
   ],
   [
    "Page structure",
    "Skip destination",
    "Give the main region a target for skip links and leave space for a fixed toolbar. Apply .sample to the main element.",
    ".sample {\n  scroll-margin-top:5rem;\n}"
   ],
   [
    "Page structure",
    "Skip link",
    "Make the keyboard shortcut to main content visible and easy to activate. Apply .sample to the a element.",
    ".sample {\n  display:inline-block;\n  padding:.75rem;\n  text-decoration:underline;\n}"
   ],
   [
    "Page structure",
    "Site header",
    "Separate the brand and account link across the available width. Apply .sample to the header element.",
    ".sample {\n  display:flex;\n  justify-content:space-between;\n  align-items:center;\n}"
   ],
   [
    "Page structure",
    "Breadcrumb trail",
    "Name the navigation landmark and mark the current page. Apply .sample to the nav element.",
    ".sample {\n  display:flex;\n  gap:.75rem;\n  font-size:.875rem;\n}"
   ],
   [
    "Page structure",
    "Related links",
    "Use a complementary region for supporting content. Apply .sample to the aside element.",
    ".sample {\n  border-inline-start:2px solid currentColor;\n  padding-inline-start:1rem;\n}"
   ],
   [
    "Page structure",
    "Legal footer",
    "Group legal links at the end of a page and allow wrapping. Apply .sample to the footer element.",
    ".sample {\n  display:flex;\n  flex-wrap:wrap;\n  gap:1.5rem;\n}"
   ],
   [
    "Page structure",
    "Chapter section",
    "Connect the region to its heading using a unique ID. Apply .sample to the section element.",
    ".sample {\n  padding-block:3rem;\n  border-top:1px solid currentColor;\n}"
   ],
   [
    "Page structure",
    "Contact block",
    "Use address for contact details belonging to the page or article. Apply .sample to the address element.",
    ".sample {\n  font-style:normal;\n  line-height:1.5;\n}"
   ],
   [
    "Page structure",
    "Topic break",
    "Separate shifts in topic without introducing a new heading. Apply .sample to the hr element.",
    ".sample {\n  border:0;\n  border-top:1px dashed currentColor;\n  margin-block:2rem;\n}"
   ],
   [
    "Readable text",
    "Balanced headline",
    "Balance a short heading across lines without forcing breaks. Apply .sample to the h1 element.",
    ".sample {\n  text-wrap:balance;\n  font-size:2.25rem;\n  font-weight:700;\n}"
   ],
   [
    "Readable text",
    "Lead paragraph",
    "Use generous line spacing for introductory copy. Apply .sample to the p element.",
    ".sample {\n  font-size:1.125rem;\n  line-height:1.75;\n}"
   ],
   [
    "Readable text",
    "Inline shortcut",
    "Differentiate a keyboard key from surrounding prose. Apply .sample to the kbd element.",
    ".sample {\n  border:1px solid currentColor;\n  border-radius:.25rem;\n  padding:.25rem;\n  font-family:monospace;\n}"
   ],
   [
    "Readable text",
    "Code sample",
    "Preserve indentation and scroll long lines inside the code block. Apply .sample to the pre element.",
    ".sample {\n  white-space:pre;\n  overflow-x:auto;\n  padding:1rem;\n  background:#171717;\n  color:white;\n}"
   ],
   [
    "Readable text",
    "Highlight match",
    "Use mark for text relevant to a search result. Apply .sample to the mark element.",
    ".sample {\n  background:white;\n  color:black;\n  padding-inline:.25rem;\n}"
   ],
   [
    "Readable text",
    "Deleted price",
    "Use del to show a removed value without relying on color. Apply .sample to the del element.",
    ".sample {\n  text-decoration:line-through;\n  text-decoration-thickness:2px;\n}"
   ],
   [
    "Readable text",
    "Inserted text",
    "Use ins for newly added wording and offset the underline. Apply .sample to the ins element.",
    ".sample {\n  text-decoration:underline;\n  text-underline-offset:4px;\n}"
   ],
   [
    "Readable text",
    "Machine date",
    "Supply an ISO date alongside the human-friendly version. Apply .sample to the time element.",
    ".sample {\n  font-variant-numeric:tabular-nums;\n  white-space:nowrap;\n}"
   ],
   [
    "Readable text",
    "Abbreviation hint",
    "Expand important abbreviations in surrounding prose too. Apply .sample to the abbr element.",
    ".sample {\n  text-decoration:underline dotted;\n  cursor:help;\n}"
   ],
   [
    "Readable text",
    "Block quotation",
    "Link the source through cite and keep attribution visible in surrounding text. Apply .sample to the blockquote element.",
    ".sample {\n  margin-inline:0;\n  padding:1.25rem;\n  font-style:italic;\n  border-inline-start:4px solid;\n}"
   ],
   [
    "Lists and grids",
    "Checklist",
    "Use an unordered list for items without a required order. Apply .sample to the ul element.",
    ".sample {\n  list-style:disc;\n  padding-inline-start:1.5rem;\n  line-height:2;\n}"
   ],
   [
    "Lists and grids",
    "Numbered procedure",
    "Use an ordered list when sequence matters. Apply .sample to the ol element.",
    ".sample {\n  list-style:decimal inside;\n  display:grid;\n  gap:.5rem;\n}"
   ],
   [
    "Lists and grids",
    "Definition pairs",
    "Put terms in the first column and their definitions in the second. Apply .sample to the dl element.",
    ".sample {\n  display:grid;\n  grid-template-columns:auto 1fr;\n  gap:1rem;\n}"
   ],
   [
    "Lists and grids",
    "Product tiles",
    "Fit more items automatically as space increases. Apply .sample to the ul element.",
    ".sample {\n  display:grid;\n  grid-template-columns:repeat(auto-fit,minmax(min(12rem,100%),1fr));\n  gap:1rem;\n  list-style:none;\n}"
   ],
   [
    "Lists and grids",
    "Wrapping tags",
    "Wrap labels onto another line instead of clipping them. Apply .sample to the ul element.",
    ".sample {\n  display:flex;\n  flex-wrap:wrap;\n  gap:.5rem;\n  list-style:none;\n  padding:0;\n}"
   ],
   [
    "Lists and grids",
    "Ranked results",
    "Start numbering at the correct offset on the second results page. Apply .sample to the ol element.",
    ".sample {\n  list-style:decimal;\n  padding-left:2rem;\n  font-variant-numeric:tabular-nums;\n}"
   ],
   [
    "Lists and grids",
    "Invoice table",
    "Use column headers and a caption for screen reader navigation. Apply .sample to the table element.",
    ".sample {\n  border-collapse:collapse;\n  width:100%;\n  font-variant-numeric:tabular-nums;\n}"
   ],
   [
    "Lists and grids",
    "Comparison table",
    "A fixed layout keeps equal column widths across rows. Apply .sample to the table element.",
    ".sample {\n  table-layout:fixed;\n  width:100%;\n  text-align:left;\n}"
   ],
   [
    "Lists and grids",
    "Horizontal menu",
    "Allow a long set of navigation links to scroll locally. Apply .sample to the nav element.",
    ".sample {\n  display:flex;\n  overflow-x:auto;\n  white-space:nowrap;\n  gap:2rem;\n}"
   ],
   [
    "Lists and grids",
    "Action menu",
    "Use a list of actions with native buttons inside a form. Apply .sample to the menu element.",
    ".sample {\n  display:flex;\n  justify-content:flex-end;\n  gap:.75rem;\n  list-style:none;\n}"
   ],
   [
    "Input patterns",
    "Email field",
    "Enable email validation and supply a label for assistive technology. Apply .sample to the input element.",
    ".sample {\n  width:100%;\n  padding:.75rem;\n  border:1px solid currentColor;\n}"
   ],
   [
    "Input patterns",
    "Phone field",
    "Offer a telephone keyboard without forcing one national format. Apply .sample to the input element.",
    ".sample {\n  font-variant-numeric:tabular-nums;\n  letter-spacing:.05em;\n}"
   ],
   [
    "Input patterns",
    "Quantity field",
    "Use min and step for whole units and repeat validation on the server. Apply .sample to the input element.",
    ".sample {\n  width:6rem;\n  text-align:right;\n  padding:.5rem;\n}"
   ],
   [
    "Input patterns",
    "Search form",
    "Use a named field so a GET request includes the query. Apply .sample to the form element.",
    ".sample {\n  display:flex;\n  gap:.5rem;\n  align-items:stretch;\n}"
   ],
   [
    "Input patterns",
    "Date picker",
    "Use ISO dates for bounds even when browsers localize the control. Apply .sample to the input element.",
    ".sample {\n  color-scheme:dark;\n  padding:.5rem;\n  background:#171717;\n  color:white;\n}"
   ],
   [
    "Input patterns",
    "Appointment time",
    "Limit selections to office hours using local wall time. Apply .sample to the input element.",
    ".sample {\n  min-width:9rem;\n  padding:.75rem;\n  border-radius:.5rem;\n}"
   ],
   [
    "Input patterns",
    "Image upload",
    "Treat accept as a picker hint and validate files on the server. Apply .sample to the input element.",
    ".sample {\n  max-width:100%;\n  font-size:.875rem;\n  border:1px dashed currentColor;\n  padding:1rem;\n}"
   ],
   [
    "Input patterns",
    "Message box",
    "Allow vertical resizing while protecting the form width. Apply .sample to the textarea element.",
    ".sample {\n  width:100%;\n  min-height:8rem;\n  resize:vertical;\n}"
   ],
   [
    "Input patterns",
    "Country dropdown",
    "Give each option a stable submitted value. Apply .sample to the select element.",
    ".sample {\n  min-width:10rem;\n  border:1px solid currentColor;\n  padding:.625rem;\n}"
   ],
   [
    "Input patterns",
    "Plan choices",
    "Group radio choices with a legend and a shared name. Apply .sample to the fieldset element.",
    ".sample {\n  display:grid;\n  gap:.75rem;\n  padding:1rem;\n  border:1px solid currentColor;\n}"
   ],
   [
    "Accessible controls",
    "Checkbox label",
    "Wrap the input so the entire label toggles the option. Apply .sample to the label element.",
    ".sample {\n  display:inline-flex;\n  align-items:center;\n  gap:.5rem;\n  cursor:pointer;\n}"
   ],
   [
    "Accessible controls",
    "Range slider",
    "Use a range input for approximate values and include the bounds. Apply .sample to the input element.",
    ".sample {\n  width:100%;\n  accent-color:currentColor;\n}"
   ],
   [
    "Accessible controls",
    "Read-only code",
    "Allow copying a reference while preventing edits. Apply .sample to the input element.",
    ".sample {\n  font-family:monospace;\n  user-select:all;\n  padding:.5rem;\n}"
   ],
   [
    "Accessible controls",
    "Submit order",
    "Give a primary action a large target and explicit type. Apply .sample to the button element.",
    ".sample {\n  background:white;\n  color:black;\n  padding:.75rem 1.5rem;\n  font-weight:600;\n  border-radius:.5rem;\n}"
   ],
   [
    "Accessible controls",
    "Disabled action",
    "Use the native disabled attribute to prevent interaction. Apply .sample to the button element.",
    ".sample {\n  opacity:.6;\n  cursor:not-allowed;\n  min-height:2.75rem;\n}"
   ],
   [
    "Accessible controls",
    "Reset form",
    "Keep the reset action visually distinct from submission. Apply .sample to the button element.",
    ".sample {\n  background:transparent;\n  color:inherit;\n  text-decoration:underline;\n  padding:.5rem;\n}"
   ],
   [
    "Accessible controls",
    "Expandable answer",
    "Use native disclosure behavior without a click handler. Apply .sample to the details element.",
    ".sample {\n  border-bottom:1px solid currentColor;\n  padding-block:1rem;\n}"
   ],
   [
    "Accessible controls",
    "Live status",
    "Update an existing status region when an operation finishes. Apply .sample to the p element.",
    ".sample {\n  font-size:.875rem;\n  min-height:1.5rem;\n  font-weight:500;\n}"
   ],
   [
    "Accessible controls",
    "Validation alert",
    "Use an alert for an urgent error and include corrective text. Apply .sample to the p element.",
    ".sample {\n  border:2px solid currentColor;\n  padding:.75rem;\n  font-weight:600;\n}"
   ],
   [
    "Accessible controls",
    "Accessible progress",
    "Set max and value to report determinate completion. Apply .sample to the progress element.",
    ".sample {\n  display:block;\n  width:100%;\n  height:.5rem;\n}"
   ],
   [
    "Media and links",
    "Avatar crop",
    "Reserve space before the portrait loads and preserve its proportions. Apply .sample to the img element.",
    ".sample {\n  width:4rem;\n  height:4rem;\n  object-fit:cover;\n  border-radius:50%;\n}"
   ],
   [
    "Media and links",
    "Lazy photograph",
    "Defer offscreen images and preserve the original aspect ratio. Apply .sample to the img element.",
    ".sample {\n  display:block;\n  max-width:100%;\n  height:auto;\n}"
   ],
   [
    "Media and links",
    "Decorative banner",
    "An empty alt hides purely decorative imagery from screen readers. Apply .sample to the img element.",
    ".sample {\n  width:100%;\n  height:8rem;\n  object-fit:cover;\n  pointer-events:none;\n}"
   ],
   [
    "Media and links",
    "Captioned figure",
    "Connect the visible caption to its illustration. Apply .sample to the figure element.",
    ".sample {\n  display:grid;\n  gap:.5rem;\n  text-align:center;\n}"
   ],
   [
    "Media and links",
    "Responsive video",
    "Supply a caption track and native playback controls. Apply .sample to the video element.",
    ".sample {\n  aspect-ratio:16/9;\n  width:100%;\n  background:black;\n}"
   ],
   [
    "Media and links",
    "Audio player",
    "Provide a companion transcript for spoken content. Apply .sample to the audio element.",
    ".sample {\n  width:100%;\n  max-width:32rem;\n}"
   ],
   [
    "Media and links",
    "Embedded map",
    "Use a descriptive frame title and defer below-the-fold loading. Apply .sample to the iframe element.",
    ".sample {\n  width:100%;\n  height:18rem;\n  border:0;\n}"
   ],
   [
    "Media and links",
    "Download report",
    "Use the download hint for a same-origin file and include its format. Apply .sample to the a element.",
    ".sample {\n  display:inline-flex;\n  align-items:center;\n  border:1px solid currentColor;\n  padding:.75rem;\n}"
   ],
   [
    "Media and links",
    "Phone link",
    "Use an international dialing URI while formatting the displayed number. Apply .sample to the a element.",
    ".sample {\n  white-space:nowrap;\n  text-decoration:underline;\n  font-variant-numeric:tabular-nums;\n}"
   ],
   [
    "Media and links",
    "External guide",
    "Tell readers when a new browsing context will open. Apply .sample to the a element.",
    ".sample {\n  text-decoration:underline;\n  text-underline-offset:.25rem;\n  text-decoration-thickness:1px;\n}"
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
    "function Hello({ name = \"Guest\" }) {\n  return <h1>Hello, {name}!</h1>;\n}\nexport default function App() {\n  return <Hello name=\"Ada\" />;\n}"
   ],
   [
    "Components",
    "Children",
    "Compose reusable shells by rendering nested content through children.",
    "function Panel({ title, children }) {\n  return <section><h2>{title}</h2>{children}</section>;\n}\nconst view = <Panel title=\"Notes\">Draft</Panel>;"
   ],
   [
    "Components",
    "Conditional rendering",
    "Use a ternary for alternatives. A boolean condition avoids rendering a stray zero.",
    "function Inbox({ count }) {\n  return count > 0\n    ? <strong>{count} unread</strong>\n    : <span>All caught up</span>;\n}"
   ],
   [
    "Components",
    "Lists & keys",
    "Use a stable ID unique among siblings so state follows each item across reorders.",
    "function List({ rows }) {\n  return <ul>{rows.map(row =>\n    <li key={row.id}>{row.name}</li>\n  )}</ul>;\n}"
   ],
   [
    "State",
    "Functional updates",
    "Pass a function when the next value depends on the previous one. Call hooks at component top level.",
    "import { useState } from \"react\";\nfunction Counter() {\n  const [n, setN] = useState(0);\n  return <button onClick={() => setN(v => v + 1)}>\n    {n}\n  </button>;\n}"
   ],
   [
    "State",
    "Controlled inputs",
    "Import named hooks from react. Pair value with onChange to keep input and state in sync.",
    "function Search() {\n  const [q, setQ] = useState(\"\");\n  return <input aria-label=\"Search\" value={q}\n    onChange={e => setQ(e.target.value)} />;\n}"
   ],
   [
    "State",
    "Immutable updates",
    "Copy each changed level. These setters assume an object and a list held in state.",
    "setUser(u => ({ ...u, name: \"Ada\" }));\nsetRows(rs => [...rs, newRow]);\nsetRows(rs => rs.filter(r => r.id !== id));\nsetRows(rs => rs.map(r =>\n  r.id === id ? { ...r, done: true } : r));"
   ],
   [
    "State",
    "Derived values",
    "Calculate from current props during render. No synchronization effect is needed.",
    "function Total({ items }) {\n  const sum = items.reduce((s, i) => s + i.price, 0);\n  return <output>{sum.toFixed(2)}</output>;\n}"
   ],
   [
    "Hooks",
    "Refs & focus",
    "Refs persist across renders. Changing current does not trigger a render.",
    "function Editor() {\n  const field = useRef(null);\n  return <>\n    <input ref={field} aria-label=\"Note\" />\n    <button onClick={() => field.current?.focus()}>\n      Edit\n    </button>\n  </>;\n}"
   ],
   [
    "Hooks",
    "Effect cleanup",
    "Synchronize with external systems. React runs cleanup before resubscribing and on unmount.",
    "function useTitle(title) {\n  useEffect(() => {\n    const old = document.title;\n    document.title = title;\n    return () => { document.title = old; };\n  }, [title]);\n}"
   ],
   [
    "Hooks",
    "Custom timer hook",
    "Use a functional update to avoid capturing stale state. Clear the interval on cleanup.",
    "function useSeconds() {\n  const [n, setN] = useState(0);\n  useEffect(() => {\n    const id = setInterval(() => setN(x => x + 1), 1000);\n    return () => clearInterval(id);\n  }, []);\n  return n;\n}"
   ],
   [
    "Hooks",
    "Memoized values",
    "Cache expensive calculations after measuring. Dependencies are compared by identity.",
    "const sorted = useMemo(() =>\n  [...rows].sort((a, b) => a.name.localeCompare(b.name)),\n  [rows]\n);"
   ],
   [
    "Patterns",
    "Context",
    "Create context outside components. Consumers read the closest provider.",
    "const Theme = createContext(\"light\");\nfunction Label() {\n  return <span>{useContext(Theme)}</span>;\n}\nconst view = <Theme.Provider value=\"dark\">\n  <Label />\n</Theme.Provider>;"
   ],
   [
    "Patterns",
    "Reducer",
    "Keep state transitions pure and dispatch actions from event handlers.",
    "function reducer(n, action) {\n  return action.type === \"reset\" ? 0 : n + action.by;\n}\n// Inside a component\nconst [n, dispatch] = useReducer(reducer, 0);\nconst add = () => dispatch({ type: \"add\", by: 1 });"
   ],
   [
    "Patterns",
    "Form submission",
    "Prevent browser navigation when handling submit in JavaScript. Give controls names.",
    "function Save({ onSave }) {\n  return <form onSubmit={e => {\n    e.preventDefault();\n    onSave(new FormData(e.currentTarget).get(\"title\"));\n  }}>\n    <input name=\"title\" aria-label=\"Title\" required />\n    <button>Save</button>\n  </form>;\n}"
   ],
   [
    "Patterns",
    "Lazy loading",
    "Declare lazy outside the component. The loaded module should have a default export.",
    "import { lazy, Suspense } from \"react\";\nconst Chart = lazy(() => import(\"./Chart\"));\nfunction Report() {\n  return <Suspense fallback={<p>Loading…</p>}>\n    <Chart />\n  </Suspense>;\n}"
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
   ],
   [
    "Page structure",
    "Article column",
    "Keep long prose near 65 characters per line for easier reading. This component uses Tailwind utilities.",
    "function ArticleColumnExample() {\n  return (\n    <article className=\"max-w-prose mx-auto\"><h2>Field notes</h2><p>We left before sunrise.</p></article>\n  );\n}"
   ],
   [
    "Page structure",
    "Skip destination",
    "Give the main region a target for skip links and leave space for a fixed toolbar. This component uses Tailwind utilities.",
    "function SkipDestinationExample() {\n  return (\n    <main className=\"scroll-mt-20\" id=\"content\" tabIndex=\"-1\"><h1>Dashboard</h1></main>\n  );\n}"
   ],
   [
    "Page structure",
    "Skip link",
    "Make the keyboard shortcut to main content visible and easy to activate. This component uses Tailwind utilities.",
    "function SkipLinkExample() {\n  return (\n    <a className=\"inline-block p-3 underline\" href=\"#content\">Skip to content</a>\n  );\n}"
   ],
   [
    "Page structure",
    "Site header",
    "Separate the brand and account link across the available width. This component uses Tailwind utilities.",
    "function SiteHeaderExample() {\n  return (\n    <header className=\"flex justify-between items-center\"><strong>Studio</strong><a href=\"/account\">Account</a></header>\n  );\n}"
   ],
   [
    "Page structure",
    "Breadcrumb trail",
    "Name the navigation landmark and mark the current page. This component uses Tailwind utilities.",
    "function BreadcrumbTrailExample() {\n  return (\n    <nav className=\"flex gap-3 text-sm\" aria-label=\"Breadcrumb\"><a href=\"/\">Home</a><span aria-current=\"page\">Notes</span></nav>\n  );\n}"
   ],
   [
    "Page structure",
    "Related links",
    "Use a complementary region for supporting content. This component uses Tailwind utilities.",
    "function RelatedLinksExample() {\n  return (\n    <aside className=\"border-s-2 border-current ps-4\" aria-label=\"Related\"><a href=\"/guide\">Read the guide</a></aside>\n  );\n}"
   ],
   [
    "Page structure",
    "Legal footer",
    "Group legal links at the end of a page and allow wrapping. This component uses Tailwind utilities.",
    "function LegalFooterExample() {\n  return (\n    <footer className=\"flex flex-wrap gap-6\"><a href=\"/terms\">Terms</a><a href=\"/privacy\">Privacy</a></footer>\n  );\n}"
   ],
   [
    "Page structure",
    "Chapter section",
    "Connect the region to its heading using a unique ID. This component uses Tailwind utilities.",
    "function ChapterSectionExample() {\n  return (\n    <section className=\"py-12 border-t border-current\" aria-labelledby=\"ch\"><h2 id=\"ch\">Chapter one</h2><p>Start here.</p></section>\n  );\n}"
   ],
   [
    "Page structure",
    "Contact block",
    "Use address for contact details belonging to the page or article. This component uses Tailwind utilities.",
    "function ContactBlockExample() {\n  return (\n    <address className=\"not-italic leading-6\"><a href=\"mailto:team@example.com\">Contact the team</a></address>\n  );\n}"
   ],
   [
    "Page structure",
    "Topic break",
    "Separate shifts in topic without introducing a new heading. This component uses Tailwind utilities.",
    "function TopicBreakExample() {\n  return (\n    <hr className=\"border-0 border-t border-dashed border-current my-8\" />\n  );\n}"
   ],
   [
    "Readable text",
    "Balanced headline",
    "Balance a short heading across lines without forcing breaks. This component uses Tailwind utilities.",
    "function BalancedHeadlineExample() {\n  return (\n    <h1 className=\"text-balance text-4xl font-bold\">Build a better reading list</h1>\n  );\n}"
   ],
   [
    "Readable text",
    "Lead paragraph",
    "Use generous line spacing for introductory copy. This component uses Tailwind utilities.",
    "function LeadParagraphExample() {\n  return (\n    <p className=\"text-lg leading-[1.75]\">Keep your favorite essays in one place.</p>\n  );\n}"
   ],
   [
    "Readable text",
    "Inline shortcut",
    "Differentiate a keyboard key from surrounding prose. This component uses Tailwind utilities.",
    "function InlineShortcutExample() {\n  return (\n    <kbd className=\"border border-current rounded p-1 font-mono\">Esc</kbd>\n  );\n}"
   ],
   [
    "Readable text",
    "Code sample",
    "Preserve indentation and scroll long lines inside the code block. This component uses Tailwind utilities.",
    "function CodeSampleExample() {\n  return (\n    <pre className=\"whitespace-pre overflow-x-auto p-4 bg-neutral-900 text-white\"><code>npm run build</code></pre>\n  );\n}"
   ],
   [
    "Readable text",
    "Highlight match",
    "Use mark for text relevant to a search result. This component uses Tailwind utilities.",
    "function HighlightMatchExample() {\n  return (\n    <mark className=\"bg-white text-black px-1\">invoice</mark>\n  );\n}"
   ],
   [
    "Readable text",
    "Deleted price",
    "Use del to show a removed value without relying on color. This component uses Tailwind utilities.",
    "function DeletedPriceExample() {\n  return (\n    <del className=\"line-through decoration-2\">$99</del>\n  );\n}"
   ],
   [
    "Readable text",
    "Inserted text",
    "Use ins for newly added wording and offset the underline. This component uses Tailwind utilities.",
    "function InsertedTextExample() {\n  return (\n    <ins className=\"underline underline-offset-4\">Free delivery</ins>\n  );\n}"
   ],
   [
    "Readable text",
    "Machine date",
    "Supply an ISO date alongside the human-friendly version. This component uses Tailwind utilities.",
    "function MachineDateExample() {\n  return (\n    <time className=\"tabular-nums whitespace-nowrap\" dateTime=\"2026-04-05\">5 April 2026</time>\n  );\n}"
   ],
   [
    "Readable text",
    "Abbreviation hint",
    "Expand important abbreviations in surrounding prose too. This component uses Tailwind utilities.",
    "function AbbreviationHintExample() {\n  return (\n    <abbr className=\"underline decoration-dotted cursor-help\" title=\"Application Programming Interface\">API</abbr>\n  );\n}"
   ],
   [
    "Readable text",
    "Block quotation",
    "Link the source through cite and keep attribution visible in surrounding text. This component uses Tailwind utilities.",
    "function BlockQuotationExample() {\n  return (\n    <blockquote className=\"mx-0 p-5 italic border-s-4 border-current\" cite=\"/interview\"><p>Make time to read.</p></blockquote>\n  );\n}"
   ],
   [
    "Lists and grids",
    "Checklist",
    "Use an unordered list for items without a required order. This component uses Tailwind utilities.",
    "function ChecklistExample() {\n  return (\n    <ul className=\"list-disc ps-6 leading-8\"><li>Backup</li><li>Review</li></ul>\n  );\n}"
   ],
   [
    "Lists and grids",
    "Numbered procedure",
    "Use an ordered list when sequence matters. This component uses Tailwind utilities.",
    "function NumberedProcedureExample() {\n  return (\n    <ol className=\"list-decimal list-inside grid gap-2\"><li>Compile</li><li>Test</li></ol>\n  );\n}"
   ],
   [
    "Lists and grids",
    "Definition pairs",
    "Put terms in the first column and their definitions in the second. This component uses Tailwind utilities.",
    "function DefinitionPairsExample() {\n  return (\n    <dl className=\"grid grid-cols-[auto_1fr] gap-4\"><dt>CPU</dt><dd>Processor</dd><dt>RAM</dt><dd>Memory</dd></dl>\n  );\n}"
   ],
   [
    "Lists and grids",
    "Product tiles",
    "Fit more items automatically as space increases. This component uses Tailwind utilities.",
    "function ProductTilesExample() {\n  return (\n    <ul className=\"grid grid-cols-[repeat(auto-fit,minmax(min(12rem,100%),1fr))] gap-4 list-none\"><li>Notebook</li><li>Pencil</li></ul>\n  );\n}"
   ],
   [
    "Lists and grids",
    "Wrapping tags",
    "Wrap labels onto another line instead of clipping them. This component uses Tailwind utilities.",
    "function WrappingTagsExample() {\n  return (\n    <ul className=\"flex flex-wrap gap-2 list-none p-0\" aria-label=\"Tags\"><li>Books</li><li>Art</li></ul>\n  );\n}"
   ],
   [
    "Lists and grids",
    "Ranked results",
    "Start numbering at the correct offset on the second results page. This component uses Tailwind utilities.",
    "function RankedResultsExample() {\n  return (\n    <ol className=\"list-decimal pl-8 tabular-nums\" start={11}><li>Lake</li><li>River</li></ol>\n  );\n}"
   ],
   [
    "Lists and grids",
    "Invoice table",
    "Use column headers and a caption for screen reader navigation. This component uses Tailwind utilities.",
    "function InvoiceTableExample() {\n  return (\n    <table className=\"border-collapse w-full tabular-nums\"><caption>Orders</caption><thead><tr><th scope=\"col\">Item</th><th scope=\"col\">Qty</th></tr></thead><tbody><tr><td>Tea</td><td>2</td></tr></tbody></table>\n  );\n}"
   ],
   [
    "Lists and grids",
    "Comparison table",
    "A fixed layout keeps equal column widths across rows. This component uses Tailwind utilities.",
    "function ComparisonTableExample() {\n  return (\n    <table className=\"table-fixed w-full text-left\"><tbody><tr><th scope=\"row\">Free</th><td>2 GB</td></tr><tr><th scope=\"row\">Pro</th><td>50 GB</td></tr></tbody></table>\n  );\n}"
   ],
   [
    "Lists and grids",
    "Horizontal menu",
    "Allow a long set of navigation links to scroll locally. This component uses Tailwind utilities.",
    "function HorizontalMenuExample() {\n  return (\n    <nav className=\"flex overflow-x-auto whitespace-nowrap gap-8\" aria-label=\"Topics\"><a href=\"#a\">Archives</a><a href=\"#b\">Books</a></nav>\n  );\n}"
   ],
   [
    "Lists and grids",
    "Action menu",
    "Use a list of actions with native buttons inside a form. This component uses Tailwind utilities.",
    "function ActionMenuExample() {\n  return (\n    <menu className=\"flex justify-end gap-3 list-none\"><li><button type=\"reset\">Reset</button></li><li><button type=\"submit\">Apply</button></li></menu>\n  );\n}"
   ],
   [
    "Input patterns",
    "Email field",
    "Enable email validation and supply a label for assistive technology. This component uses Tailwind utilities.",
    "function EmailFieldExample() {\n  return (\n    <input className=\"w-full p-3 border border-current\" aria-label=\"Email\" type=\"email\" name=\"email\" autoComplete=\"email\" required />\n  );\n}"
   ],
   [
    "Input patterns",
    "Phone field",
    "Offer a telephone keyboard without forcing one national format. This component uses Tailwind utilities.",
    "function PhoneFieldExample() {\n  return (\n    <input className=\"tabular-nums tracking-wider\" type=\"tel\" name=\"phone\" aria-label=\"Phone\" autoComplete=\"tel\" />\n  );\n}"
   ],
   [
    "Input patterns",
    "Quantity field",
    "Use min and step for whole units and repeat validation on the server. This component uses Tailwind utilities.",
    "function QuantityFieldExample() {\n  return (\n    <input className=\"w-24 text-right p-2\" type=\"number\" min={1} step={1} name=\"qty\" aria-label=\"Quantity\" />\n  );\n}"
   ],
   [
    "Input patterns",
    "Search form",
    "Use a named field so a GET request includes the query. This component uses Tailwind utilities.",
    "function SearchFormExample() {\n  return (\n    <form className=\"flex gap-2 items-stretch\" action=\"/search\" method=\"get\"><input type=\"search\" name=\"q\" aria-label=\"Search\"/><button>Find</button></form>\n  );\n}"
   ],
   [
    "Input patterns",
    "Date picker",
    "Use ISO dates for bounds even when browsers localize the control. This component uses Tailwind utilities.",
    "function DatePickerExample() {\n  return (\n    <input className=\"scheme-dark p-2 bg-neutral-900 text-white\" type=\"date\" min=\"2025-01-01\" aria-label=\"Arrival\" name=\"arrival\" />\n  );\n}"
   ],
   [
    "Input patterns",
    "Appointment time",
    "Limit selections to office hours using local wall time. This component uses Tailwind utilities.",
    "function AppointmentTimeExample() {\n  return (\n    <input className=\"min-w-36 p-3 rounded-lg\" type=\"time\" min=\"09:00\" max=\"17:00\" aria-label=\"Appointment\" />\n  );\n}"
   ],
   [
    "Input patterns",
    "Image upload",
    "Treat accept as a picker hint and validate files on the server. This component uses Tailwind utilities.",
    "function ImageUploadExample() {\n  return (\n    <input className=\"max-w-full text-sm border border-dashed border-current p-4\" type=\"file\" accept=\"image/png,image/jpeg\" name=\"photo\" aria-label=\"Profile photo\" />\n  );\n}"
   ],
   [
    "Input patterns",
    "Message box",
    "Allow vertical resizing while protecting the form width. This component uses Tailwind utilities.",
    "function MessageBoxExample() {\n  return (\n    <textarea className=\"w-full min-h-32 resize-y\" name=\"message\" aria-label=\"Message\" maxLength={500}></textarea>\n  );\n}"
   ],
   [
    "Input patterns",
    "Country dropdown",
    "Give each option a stable submitted value. This component uses Tailwind utilities.",
    "function CountryDropdownExample() {\n  return (\n    <select className=\"min-w-40 border border-current p-2.5\" name=\"country\" aria-label=\"Country\"><option value=\"IN\">India</option><option value=\"JP\">Japan</option></select>\n  );\n}"
   ],
   [
    "Input patterns",
    "Plan choices",
    "Group radio choices with a legend and a shared name. This component uses Tailwind utilities.",
    "function PlanChoicesExample() {\n  return (\n    <fieldset className=\"grid gap-3 p-4 border border-current\"><legend>Plan</legend><label><input type=\"radio\" name=\"plan\" value=\"free\"/> Free</label><label><input type=\"radio\" name=\"plan\" value=\"pro\"/> Pro</label></fieldset>\n  );\n}"
   ],
   [
    "Accessible controls",
    "Checkbox label",
    "Wrap the input so the entire label toggles the option. This component uses Tailwind utilities.",
    "function CheckboxLabelExample() {\n  return (\n    <label className=\"inline-flex items-center gap-2 cursor-pointer\"><input type=\"checkbox\" name=\"alerts\"/> Send alerts</label>\n  );\n}"
   ],
   [
    "Accessible controls",
    "Range slider",
    "Use a range input for approximate values and include the bounds. This component uses Tailwind utilities.",
    "function RangeSliderExample() {\n  return (\n    <input className=\"w-full accent-current\" type=\"range\" min={0} max={10} step={1} aria-label=\"Volume\" />\n  );\n}"
   ],
   [
    "Accessible controls",
    "Read-only code",
    "Allow copying a reference while preventing edits. This component uses Tailwind utilities.",
    "function ReadOnlyCodeExample() {\n  return (\n    <input className=\"font-mono select-all p-2\" readOnly aria-label=\"Reference\" value=\"INV-7\" />\n  );\n}"
   ],
   [
    "Accessible controls",
    "Submit order",
    "Give a primary action a large target and explicit type. This component uses Tailwind utilities.",
    "function SubmitOrderExample() {\n  return (\n    <button className=\"bg-white text-black py-3 px-6 font-semibold rounded-lg\" type=\"submit\">Place order</button>\n  );\n}"
   ],
   [
    "Accessible controls",
    "Disabled action",
    "Use the native disabled attribute to prevent interaction. This component uses Tailwind utilities.",
    "function DisabledActionExample() {\n  return (\n    <button className=\"opacity-60 cursor-not-allowed min-h-11\" disabled type=\"button\">Saving…</button>\n  );\n}"
   ],
   [
    "Accessible controls",
    "Reset form",
    "Keep the reset action visually distinct from submission. This component uses Tailwind utilities.",
    "function ResetFormExample() {\n  return (\n    <button className=\"bg-transparent text-inherit underline p-2\" type=\"reset\">Reset fields</button>\n  );\n}"
   ],
   [
    "Accessible controls",
    "Expandable answer",
    "Use native disclosure behavior without a click handler. This component uses Tailwind utilities.",
    "function ExpandableAnswerExample() {\n  return (\n    <details className=\"border-b border-current py-4\"><summary>Shipping times</summary><p>Two days.</p></details>\n  );\n}"
   ],
   [
    "Accessible controls",
    "Live status",
    "Update an existing status region when an operation finishes. This component uses Tailwind utilities.",
    "function LiveStatusExample() {\n  return (\n    <p className=\"text-sm min-h-6 font-medium\" role=\"status\">Saved</p>\n  );\n}"
   ],
   [
    "Accessible controls",
    "Validation alert",
    "Use an alert for an urgent error and include corrective text. This component uses Tailwind utilities.",
    "function ValidationAlertExample() {\n  return (\n    <p className=\"border-2 border-current p-3 font-semibold\" role=\"alert\">Enter a valid date.</p>\n  );\n}"
   ],
   [
    "Accessible controls",
    "Accessible progress",
    "Set max and value to report determinate completion. This component uses Tailwind utilities.",
    "function AccessibleProgressExample() {\n  return (\n    <progress className=\"block w-full h-2\" value={65} max={100} aria-label=\"Upload\">65%</progress>\n  );\n}"
   ],
   [
    "Media and links",
    "Avatar crop",
    "Reserve space before the portrait loads and preserve its proportions. This component uses Tailwind utilities.",
    "function AvatarCropExample() {\n  return (\n    <img className=\"size-16 object-cover rounded-full\" src=\"/avatar.jpg\" alt=\"Ada\" width=\"64\" height=\"64\" />\n  );\n}"
   ],
   [
    "Media and links",
    "Lazy photograph",
    "Defer offscreen images and preserve the original aspect ratio. This component uses Tailwind utilities.",
    "function LazyPhotographExample() {\n  return (\n    <img className=\"block max-w-full h-auto\" src=\"/lake.jpg\" alt=\"Lake at dusk\" loading=\"lazy\" width=\"800\" height=\"500\" />\n  );\n}"
   ],
   [
    "Media and links",
    "Decorative banner",
    "An empty alt hides purely decorative imagery from screen readers. This component uses Tailwind utilities.",
    "function DecorativeBannerExample() {\n  return (\n    <img className=\"w-full h-32 object-cover pointer-events-none\" src=\"/texture.jpg\" alt=\"\" />\n  );\n}"
   ],
   [
    "Media and links",
    "Captioned figure",
    "Connect the visible caption to its illustration. This component uses Tailwind utilities.",
    "function CaptionedFigureExample() {\n  return (\n    <figure className=\"grid gap-2 text-center\"><img src=\"/chart.png\" alt=\"Sales grew by 20%\"/><figcaption>Quarterly sales</figcaption></figure>\n  );\n}"
   ],
   [
    "Media and links",
    "Responsive video",
    "Supply a caption track and native playback controls. This component uses Tailwind utilities.",
    "function ResponsiveVideoExample() {\n  return (\n    <video className=\"aspect-video w-full bg-black\" controls><source src=\"/demo.mp4\" type=\"video/mp4\"/><track kind=\"captions\" src=\"/demo.vtt\" label=\"English\" srcLang=\"en\"/></video>\n  );\n}"
   ],
   [
    "Media and links",
    "Audio player",
    "Provide a companion transcript for spoken content. This component uses Tailwind utilities.",
    "function AudioPlayerExample() {\n  return (\n    <audio className=\"w-full max-w-lg\" controls preload=\"metadata\" src=\"/lecture.ogg\">Audio unavailable</audio>\n  );\n}"
   ],
   [
    "Media and links",
    "Embedded map",
    "Use a descriptive frame title and defer below-the-fold loading. This component uses Tailwind utilities.",
    "function EmbeddedMapExample() {\n  return (\n    <iframe className=\"w-full h-72 border-0\" title=\"Campus map\" src=\"/map\" loading=\"lazy\"></iframe>\n  );\n}"
   ],
   [
    "Media and links",
    "Download report",
    "Use the download hint for a same-origin file and include its format. This component uses Tailwind utilities.",
    "function DownloadReportExample() {\n  return (\n    <a className=\"inline-flex items-center border border-current p-3\" href=\"/report.pdf\" download>Download PDF</a>\n  );\n}"
   ],
   [
    "Media and links",
    "Phone link",
    "Use an international dialing URI while formatting the displayed number. This component uses Tailwind utilities.",
    "function PhoneLinkExample() {\n  return (\n    <a className=\"whitespace-nowrap underline tabular-nums\" href=\"tel:+12025550123\">+1 202 555 0123</a>\n  );\n}"
   ],
   [
    "Media and links",
    "External guide",
    "Tell readers when a new browsing context will open. This component uses Tailwind utilities.",
    "function ExternalGuideExample() {\n  return (\n    <a className=\"underline underline-offset-4 decoration-1\" href=\"https://example.org\" target=\"_blank\" rel=\"noopener\">Guide (new tab)</a>\n  );\n}"
   ],
   [
    "App behavior",
    "Controlled checkbox",
    "Read checked instead of value for boolean settings",
    "function Toggle(){\n const [on,set]=useState(false);\n return <label><input type=\"checkbox\" checked={on} onChange={e=>set(e.target.checked)}/>Alerts</label>;\n}"
   ],
   [
    "App behavior",
    "Undo a change",
    "Keep a bounded list of recent selections and derive the current value",
    "const [history,set]=useState([\"Home\"]);\nconst pick=x=>set(h=>[...h.slice(-9),x]);\nconst undo=()=>set(h=>h.length>1?h.slice(0,-1):h);\nconst current=history.at(-1);"
   ],
   [
    "App behavior",
    "Editable list",
    "Update only the object that owns the edited input",
    "function rename(id,name){\n setRows(rows=>rows.map(row=>row.id===id?{...row,name}:row));\n}"
   ],
   [
    "App behavior",
    "Form focus",
    "After a failed validation focus the first invalid native field",
    "function validate(e){\n e.preventDefault();\n e.currentTarget.querySelector(\":invalid\")?.focus();\n}\n// Attach onSubmit={validate} to a form with noValidate."
   ],
   [
    "App behavior",
    "Pagination state",
    "Use a functional update and clamp to a zero-based page range",
    "const [page,setPage]=useState(0);\nconst next=()=>setPage(p=>Math.min(p+1,Math.max(0,pages-1)));\nconst visible=items.slice(page*10,page*10+10);"
   ],
   [
    "App behavior",
    "URL synchronization",
    "Update one query parameter while preserving the rest of the URL",
    "useEffect(()=>{\n const u=new URL(location.href);\n u.searchParams.set(\"tab\",tab);\n history.replaceState(history.state,\"\",u);\n},[tab]);"
   ],
   [
    "App behavior",
    "Intersection cleanup",
    "Disconnect the observer when the component leaves the DOM",
    "const ref=useRef(null);\nuseEffect(()=>{\n const io=new IntersectionObserver(([e])=>setVisible(e.isIntersecting));\n if(ref.current) io.observe(ref.current);\n return ()=>io.disconnect();\n},[]);"
   ],
   [
    "App behavior",
    "Children mapping",
    "Wrap each child with a list item using React’s child traversal API",
    "import {Children} from \"react\";\nfunction Steps({children}){return <ol>{Children.map(children,c=><li>{c}</li>)}</ol>}"
   ],
   [
    "App behavior",
    "Error boundary",
    "Catch failures in descendant rendering and display a fallback",
    "import {Component} from \"react\";\nclass Boundary extends Component {\n state={failed:false};\n static getDerivedStateFromError(){return {failed:true}}\n render(){return this.state.failed?<p>Unavailable</p>:this.props.children}\n}"
   ],
   [
    "App behavior",
    "Profiler callback",
    "Measure actual render time in development for a specific subtree",
    "import {Profiler} from \"react\";\nconst wrapped=<Profiler id=\"feed\" onRender={(id,phase,ms)=>console.log(id,phase,ms)}><Feed/></Profiler>;"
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
    "npx create-next-app@15 demo --app --ts\ncd demo\nnpm run dev\n# Production\nnpm run build\nnpm start"
   ],
   [
    "Routing",
    "File conventions",
    "A page exposes a route. Parenthesized groups organize files without changing the URL.",
    "app/layout.tsx              → root layout\napp/page.tsx                → /\napp/(shop)/cart/page.tsx    → /cart\napp/blog/[slug]/page.tsx    → /blog/hello\napp/docs/[...path]/page.tsx → /docs/a/b"
   ],
   [
    "Routing",
    "Root layout",
    "Include html and body in the root layout. Nested layouts wrap their own route segments.",
    "export default function Root({ children }:\n  { children: React.ReactNode }) {\n  return <html lang=\"en\"><body>\n    {children}\n  </body></html>\n}"
   ],
   [
    "Routing",
    "Dynamic segments",
    "In app/blog/[slug]/page.tsx await the route parameters.",
    "type Props = { params: Promise<{ slug: string }> }\nexport default async function Post({ params }: Props) {\n  const { slug } = await params\n  return <article>{slug}</article>\n}"
   ],
   [
    "Routing",
    "Internal links",
    "Link enables client navigation. Encode dynamic path segments.",
    "import Link from \"next/link\"\nexport function PostLink({ slug }: { slug: string }) {\n  return <Link href={`/blog/${encodeURIComponent(slug)}`}>\n    Read post\n  </Link>\n}"
   ],
   [
    "Rendering",
    "Server components",
    "Pages are server components by default. Keep private environment variables on the server.",
    "export default async function Page() {\n  const res = await fetch(process.env.API_URL!, {\n    cache: \"no-store\"\n  })\n  if (!res.ok) throw new Error(\"Load failed\")\n  return <pre>{JSON.stringify(await res.json())}</pre>\n}"
   ],
   [
    "Rendering",
    "Client components",
    "Put the directive before imports for interactive components. Pass serializable props across the boundary.",
    "\"use client\"\nimport { useState } from \"react\"\nexport default function Like() {\n  const [n, set] = useState(0)\n  return <button onClick={() => set(v => v + 1)}>\n    Likes {n}\n  </button>\n}"
   ],
   [
    "Rendering",
    "Loading state",
    "A loading.tsx file creates a Suspense fallback for the route segment.",
    "// app/blog/loading.tsx\nexport default function Loading() {\n  return <p role=\"status\">Loading posts…</p>\n}"
   ],
   [
    "Rendering",
    "Error boundary",
    "Use a client component in error.tsx. Reset retries the segment.",
    "// app/blog/error.tsx\n\"use client\"\nexport default function Failure({ reset }:\n  { error: Error, reset: () => void }) {\n  return <button onClick={reset}>Try again</button>\n}"
   ],
   [
    "Data",
    "Route handler",
    "In app/api/items/route.ts export functions named after HTTP methods.",
    "import type { NextRequest } from \"next/server\"\nexport function GET(req: NextRequest) {\n  const q = req.nextUrl.searchParams.get(\"q\")\n  if (!q) return Response.json([], { status: 400 })\n  return Response.json({ query: q })\n}"
   ],
   [
    "Data",
    "Time-based revalidation",
    "Set a cache lifetime in seconds for shared public data. Check the response before use.",
    "const res = await fetch(\"https://example.com/feed\", {\n  next: { revalidate: 300, tags: [\"feed\"] }\n})\nif (!res.ok) throw new Error(\"Feed unavailable\")"
   ],
   [
    "Data",
    "Path revalidation",
    "Call from a server function after an authorized write. Refresh the affected page.",
    "\"use server\"\nimport { revalidatePath } from \"next/cache\"\nexport async function refreshPosts() {\n  // Check permissions before exposing this action.\n  revalidatePath(\"/blog\")\n}"
   ],
   [
    "Data",
    "Static paths",
    "Prebuild known dynamic segments. Return keys that match folder names.",
    "export function generateStaticParams() {\n  return [\"intro\", \"setup\"].map(slug => ({ slug }))\n}"
   ],
   [
    "Utilities",
    "Metadata",
    "Export static metadata from a server page or layout.",
    "import type { Metadata } from \"next\"\nexport const metadata: Metadata = {\n  title: \"Notes\",\n  description: \"Engineering notes and examples\"\n}"
   ],
   [
    "Utilities",
    "Optimized images",
    "Put the local file in public. Intrinsic dimensions reserve layout space.",
    "import Image from \"next/image\"\nconst photo = <Image src=\"/lake.jpg\" alt=\"Lake at dawn\"\n  width={960} height={640} sizes=\"100vw\"\n  style={{ width: \"100%\", height: \"auto\" }} />"
   ],
   [
    "Utilities",
    "Programmatic navigation",
    "Use next/navigation in an App Router client component. Push adds a history entry.",
    "\"use client\"\nimport { useRouter } from \"next/navigation\"\nexport default function BackHome() {\n  const router = useRouter()\n  return <button onClick={() => router.push(\"/\")}>Home</button>\n}"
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
   ],
   [
    "Page structure",
    "Article column",
    "Keep long prose near 65 characters per line for easier reading. Place both files in the same route folder.",
    "// page.tsx\nimport styles from './demo.module.css'\nexport default function Page() {\n  return (\n    <article className={styles.sample}><h2>Field notes</h2><p>We left before sunrise.</p></article>\n  )\n}\n\n/* demo.module.css */\n.sample {\n  max-width:65ch;\n  margin-inline:auto;\n}"
   ],
   [
    "Page structure",
    "Skip destination",
    "Give the main region a target for skip links and leave space for a fixed toolbar. Place both files in the same route folder.",
    "// page.tsx\nimport styles from './demo.module.css'\nexport default function Page() {\n  return (\n    <main className={styles.sample} id=\"content\" tabIndex=\"-1\"><h1>Dashboard</h1></main>\n  )\n}\n\n/* demo.module.css */\n.sample {\n  scroll-margin-top:5rem;\n}"
   ],
   [
    "Page structure",
    "Skip link",
    "Make the keyboard shortcut to main content visible and easy to activate. Place both files in the same route folder.",
    "// page.tsx\nimport styles from './demo.module.css'\nexport default function Page() {\n  return (\n    <a className={styles.sample} href=\"#content\">Skip to content</a>\n  )\n}\n\n/* demo.module.css */\n.sample {\n  display:inline-block;\n  padding:.75rem;\n  text-decoration:underline;\n}"
   ],
   [
    "Page structure",
    "Site header",
    "Separate the brand and account link across the available width. Place both files in the same route folder.",
    "// page.tsx\nimport styles from './demo.module.css'\nexport default function Page() {\n  return (\n    <header className={styles.sample}><strong>Studio</strong><a href=\"/account\">Account</a></header>\n  )\n}\n\n/* demo.module.css */\n.sample {\n  display:flex;\n  justify-content:space-between;\n  align-items:center;\n}"
   ],
   [
    "Page structure",
    "Breadcrumb trail",
    "Name the navigation landmark and mark the current page. Place both files in the same route folder.",
    "// page.tsx\nimport styles from './demo.module.css'\nexport default function Page() {\n  return (\n    <nav className={styles.sample} aria-label=\"Breadcrumb\"><a href=\"/\">Home</a><span aria-current=\"page\">Notes</span></nav>\n  )\n}\n\n/* demo.module.css */\n.sample {\n  display:flex;\n  gap:.75rem;\n  font-size:.875rem;\n}"
   ],
   [
    "Page structure",
    "Related links",
    "Use a complementary region for supporting content. Place both files in the same route folder.",
    "// page.tsx\nimport styles from './demo.module.css'\nexport default function Page() {\n  return (\n    <aside className={styles.sample} aria-label=\"Related\"><a href=\"/guide\">Read the guide</a></aside>\n  )\n}\n\n/* demo.module.css */\n.sample {\n  border-inline-start:2px solid currentColor;\n  padding-inline-start:1rem;\n}"
   ],
   [
    "Page structure",
    "Legal footer",
    "Group legal links at the end of a page and allow wrapping. Place both files in the same route folder.",
    "// page.tsx\nimport styles from './demo.module.css'\nexport default function Page() {\n  return (\n    <footer className={styles.sample}><a href=\"/terms\">Terms</a><a href=\"/privacy\">Privacy</a></footer>\n  )\n}\n\n/* demo.module.css */\n.sample {\n  display:flex;\n  flex-wrap:wrap;\n  gap:1.5rem;\n}"
   ],
   [
    "Page structure",
    "Chapter section",
    "Connect the region to its heading using a unique ID. Place both files in the same route folder.",
    "// page.tsx\nimport styles from './demo.module.css'\nexport default function Page() {\n  return (\n    <section className={styles.sample} aria-labelledby=\"ch\"><h2 id=\"ch\">Chapter one</h2><p>Start here.</p></section>\n  )\n}\n\n/* demo.module.css */\n.sample {\n  padding-block:3rem;\n  border-top:1px solid currentColor;\n}"
   ],
   [
    "Page structure",
    "Contact block",
    "Use address for contact details belonging to the page or article. Place both files in the same route folder.",
    "// page.tsx\nimport styles from './demo.module.css'\nexport default function Page() {\n  return (\n    <address className={styles.sample}><a href=\"mailto:team@example.com\">Contact the team</a></address>\n  )\n}\n\n/* demo.module.css */\n.sample {\n  font-style:normal;\n  line-height:1.5;\n}"
   ],
   [
    "Page structure",
    "Topic break",
    "Separate shifts in topic without introducing a new heading. Place both files in the same route folder.",
    "// page.tsx\nimport styles from './demo.module.css'\nexport default function Page() {\n  return (\n    <hr className={styles.sample} />\n  )\n}\n\n/* demo.module.css */\n.sample {\n  border:0;\n  border-top:1px dashed currentColor;\n  margin-block:2rem;\n}"
   ],
   [
    "Readable text",
    "Balanced headline",
    "Balance a short heading across lines without forcing breaks. Place both files in the same route folder.",
    "// page.tsx\nimport styles from './demo.module.css'\nexport default function Page() {\n  return (\n    <h1 className={styles.sample}>Build a better reading list</h1>\n  )\n}\n\n/* demo.module.css */\n.sample {\n  text-wrap:balance;\n  font-size:2.25rem;\n  font-weight:700;\n}"
   ],
   [
    "Readable text",
    "Lead paragraph",
    "Use generous line spacing for introductory copy. Place both files in the same route folder.",
    "// page.tsx\nimport styles from './demo.module.css'\nexport default function Page() {\n  return (\n    <p className={styles.sample}>Keep your favorite essays in one place.</p>\n  )\n}\n\n/* demo.module.css */\n.sample {\n  font-size:1.125rem;\n  line-height:1.75;\n}"
   ],
   [
    "Readable text",
    "Inline shortcut",
    "Differentiate a keyboard key from surrounding prose. Place both files in the same route folder.",
    "// page.tsx\nimport styles from './demo.module.css'\nexport default function Page() {\n  return (\n    <kbd className={styles.sample}>Esc</kbd>\n  )\n}\n\n/* demo.module.css */\n.sample {\n  border:1px solid currentColor;\n  border-radius:.25rem;\n  padding:.25rem;\n  font-family:monospace;\n}"
   ],
   [
    "Readable text",
    "Code sample",
    "Preserve indentation and scroll long lines inside the code block. Place both files in the same route folder.",
    "// page.tsx\nimport styles from './demo.module.css'\nexport default function Page() {\n  return (\n    <pre className={styles.sample}><code>npm run build</code></pre>\n  )\n}\n\n/* demo.module.css */\n.sample {\n  white-space:pre;\n  overflow-x:auto;\n  padding:1rem;\n  background:#171717;\n  color:white;\n}"
   ],
   [
    "Readable text",
    "Highlight match",
    "Use mark for text relevant to a search result. Place both files in the same route folder.",
    "// page.tsx\nimport styles from './demo.module.css'\nexport default function Page() {\n  return (\n    <mark className={styles.sample}>invoice</mark>\n  )\n}\n\n/* demo.module.css */\n.sample {\n  background:white;\n  color:black;\n  padding-inline:.25rem;\n}"
   ],
   [
    "Readable text",
    "Deleted price",
    "Use del to show a removed value without relying on color. Place both files in the same route folder.",
    "// page.tsx\nimport styles from './demo.module.css'\nexport default function Page() {\n  return (\n    <del className={styles.sample}>$99</del>\n  )\n}\n\n/* demo.module.css */\n.sample {\n  text-decoration:line-through;\n  text-decoration-thickness:2px;\n}"
   ],
   [
    "Readable text",
    "Inserted text",
    "Use ins for newly added wording and offset the underline. Place both files in the same route folder.",
    "// page.tsx\nimport styles from './demo.module.css'\nexport default function Page() {\n  return (\n    <ins className={styles.sample}>Free delivery</ins>\n  )\n}\n\n/* demo.module.css */\n.sample {\n  text-decoration:underline;\n  text-underline-offset:4px;\n}"
   ],
   [
    "Readable text",
    "Machine date",
    "Supply an ISO date alongside the human-friendly version. Place both files in the same route folder.",
    "// page.tsx\nimport styles from './demo.module.css'\nexport default function Page() {\n  return (\n    <time className={styles.sample} dateTime=\"2026-04-05\">5 April 2026</time>\n  )\n}\n\n/* demo.module.css */\n.sample {\n  font-variant-numeric:tabular-nums;\n  white-space:nowrap;\n}"
   ],
   [
    "Readable text",
    "Abbreviation hint",
    "Expand important abbreviations in surrounding prose too. Place both files in the same route folder.",
    "// page.tsx\nimport styles from './demo.module.css'\nexport default function Page() {\n  return (\n    <abbr className={styles.sample} title=\"Application Programming Interface\">API</abbr>\n  )\n}\n\n/* demo.module.css */\n.sample {\n  text-decoration:underline dotted;\n  cursor:help;\n}"
   ],
   [
    "Readable text",
    "Block quotation",
    "Link the source through cite and keep attribution visible in surrounding text. Place both files in the same route folder.",
    "// page.tsx\nimport styles from './demo.module.css'\nexport default function Page() {\n  return (\n    <blockquote className={styles.sample} cite=\"/interview\"><p>Make time to read.</p></blockquote>\n  )\n}\n\n/* demo.module.css */\n.sample {\n  margin-inline:0;\n  padding:1.25rem;\n  font-style:italic;\n  border-inline-start:4px solid;\n}"
   ],
   [
    "Lists and grids",
    "Checklist",
    "Use an unordered list for items without a required order. Place both files in the same route folder.",
    "// page.tsx\nimport styles from './demo.module.css'\nexport default function Page() {\n  return (\n    <ul className={styles.sample}><li>Backup</li><li>Review</li></ul>\n  )\n}\n\n/* demo.module.css */\n.sample {\n  list-style:disc;\n  padding-inline-start:1.5rem;\n  line-height:2;\n}"
   ],
   [
    "Lists and grids",
    "Numbered procedure",
    "Use an ordered list when sequence matters. Place both files in the same route folder.",
    "// page.tsx\nimport styles from './demo.module.css'\nexport default function Page() {\n  return (\n    <ol className={styles.sample}><li>Compile</li><li>Test</li></ol>\n  )\n}\n\n/* demo.module.css */\n.sample {\n  list-style:decimal inside;\n  display:grid;\n  gap:.5rem;\n}"
   ],
   [
    "Lists and grids",
    "Definition pairs",
    "Put terms in the first column and their definitions in the second. Place both files in the same route folder.",
    "// page.tsx\nimport styles from './demo.module.css'\nexport default function Page() {\n  return (\n    <dl className={styles.sample}><dt>CPU</dt><dd>Processor</dd><dt>RAM</dt><dd>Memory</dd></dl>\n  )\n}\n\n/* demo.module.css */\n.sample {\n  display:grid;\n  grid-template-columns:auto 1fr;\n  gap:1rem;\n}"
   ],
   [
    "Lists and grids",
    "Product tiles",
    "Fit more items automatically as space increases. Place both files in the same route folder.",
    "// page.tsx\nimport styles from './demo.module.css'\nexport default function Page() {\n  return (\n    <ul className={styles.sample}><li>Notebook</li><li>Pencil</li></ul>\n  )\n}\n\n/* demo.module.css */\n.sample {\n  display:grid;\n  grid-template-columns:repeat(auto-fit,minmax(min(12rem,100%),1fr));\n  gap:1rem;\n  list-style:none;\n}"
   ],
   [
    "Lists and grids",
    "Wrapping tags",
    "Wrap labels onto another line instead of clipping them. Place both files in the same route folder.",
    "// page.tsx\nimport styles from './demo.module.css'\nexport default function Page() {\n  return (\n    <ul className={styles.sample} aria-label=\"Tags\"><li>Books</li><li>Art</li></ul>\n  )\n}\n\n/* demo.module.css */\n.sample {\n  display:flex;\n  flex-wrap:wrap;\n  gap:.5rem;\n  list-style:none;\n  padding:0;\n}"
   ],
   [
    "Lists and grids",
    "Ranked results",
    "Start numbering at the correct offset on the second results page. Place both files in the same route folder.",
    "// page.tsx\nimport styles from './demo.module.css'\nexport default function Page() {\n  return (\n    <ol className={styles.sample} start={11}><li>Lake</li><li>River</li></ol>\n  )\n}\n\n/* demo.module.css */\n.sample {\n  list-style:decimal;\n  padding-left:2rem;\n  font-variant-numeric:tabular-nums;\n}"
   ],
   [
    "Lists and grids",
    "Invoice table",
    "Use column headers and a caption for screen reader navigation. Place both files in the same route folder.",
    "// page.tsx\nimport styles from './demo.module.css'\nexport default function Page() {\n  return (\n    <table className={styles.sample}><caption>Orders</caption><thead><tr><th scope=\"col\">Item</th><th scope=\"col\">Qty</th></tr></thead><tbody><tr><td>Tea</td><td>2</td></tr></tbody></table>\n  )\n}\n\n/* demo.module.css */\n.sample {\n  border-collapse:collapse;\n  width:100%;\n  font-variant-numeric:tabular-nums;\n}"
   ],
   [
    "Lists and grids",
    "Comparison table",
    "A fixed layout keeps equal column widths across rows. Place both files in the same route folder.",
    "// page.tsx\nimport styles from './demo.module.css'\nexport default function Page() {\n  return (\n    <table className={styles.sample}><tbody><tr><th scope=\"row\">Free</th><td>2 GB</td></tr><tr><th scope=\"row\">Pro</th><td>50 GB</td></tr></tbody></table>\n  )\n}\n\n/* demo.module.css */\n.sample {\n  table-layout:fixed;\n  width:100%;\n  text-align:left;\n}"
   ],
   [
    "Lists and grids",
    "Horizontal menu",
    "Allow a long set of navigation links to scroll locally. Place both files in the same route folder.",
    "// page.tsx\nimport styles from './demo.module.css'\nexport default function Page() {\n  return (\n    <nav className={styles.sample} aria-label=\"Topics\"><a href=\"#a\">Archives</a><a href=\"#b\">Books</a></nav>\n  )\n}\n\n/* demo.module.css */\n.sample {\n  display:flex;\n  overflow-x:auto;\n  white-space:nowrap;\n  gap:2rem;\n}"
   ],
   [
    "Lists and grids",
    "Action menu",
    "Use a list of actions with native buttons inside a form. Place both files in the same route folder.",
    "// page.tsx\nimport styles from './demo.module.css'\nexport default function Page() {\n  return (\n    <menu className={styles.sample}><li><button type=\"reset\">Reset</button></li><li><button type=\"submit\">Apply</button></li></menu>\n  )\n}\n\n/* demo.module.css */\n.sample {\n  display:flex;\n  justify-content:flex-end;\n  gap:.75rem;\n  list-style:none;\n}"
   ],
   [
    "Input patterns",
    "Email field",
    "Enable email validation and supply a label for assistive technology. Place both files in the same route folder.",
    "// page.tsx\nimport styles from './demo.module.css'\nexport default function Page() {\n  return (\n    <input className={styles.sample} aria-label=\"Email\" type=\"email\" name=\"email\" autoComplete=\"email\" required />\n  )\n}\n\n/* demo.module.css */\n.sample {\n  width:100%;\n  padding:.75rem;\n  border:1px solid currentColor;\n}"
   ],
   [
    "Input patterns",
    "Phone field",
    "Offer a telephone keyboard without forcing one national format. Place both files in the same route folder.",
    "// page.tsx\nimport styles from './demo.module.css'\nexport default function Page() {\n  return (\n    <input className={styles.sample} type=\"tel\" name=\"phone\" aria-label=\"Phone\" autoComplete=\"tel\" />\n  )\n}\n\n/* demo.module.css */\n.sample {\n  font-variant-numeric:tabular-nums;\n  letter-spacing:.05em;\n}"
   ],
   [
    "Input patterns",
    "Quantity field",
    "Use min and step for whole units and repeat validation on the server. Place both files in the same route folder.",
    "// page.tsx\nimport styles from './demo.module.css'\nexport default function Page() {\n  return (\n    <input className={styles.sample} type=\"number\" min={1} step={1} name=\"qty\" aria-label=\"Quantity\" />\n  )\n}\n\n/* demo.module.css */\n.sample {\n  width:6rem;\n  text-align:right;\n  padding:.5rem;\n}"
   ],
   [
    "Input patterns",
    "Search form",
    "Use a named field so a GET request includes the query. Place both files in the same route folder.",
    "// page.tsx\nimport styles from './demo.module.css'\nexport default function Page() {\n  return (\n    <form className={styles.sample} action=\"/search\" method=\"get\"><input type=\"search\" name=\"q\" aria-label=\"Search\"/><button>Find</button></form>\n  )\n}\n\n/* demo.module.css */\n.sample {\n  display:flex;\n  gap:.5rem;\n  align-items:stretch;\n}"
   ],
   [
    "Input patterns",
    "Date picker",
    "Use ISO dates for bounds even when browsers localize the control. Place both files in the same route folder.",
    "// page.tsx\nimport styles from './demo.module.css'\nexport default function Page() {\n  return (\n    <input className={styles.sample} type=\"date\" min=\"2025-01-01\" aria-label=\"Arrival\" name=\"arrival\" />\n  )\n}\n\n/* demo.module.css */\n.sample {\n  color-scheme:dark;\n  padding:.5rem;\n  background:#171717;\n  color:white;\n}"
   ],
   [
    "Input patterns",
    "Appointment time",
    "Limit selections to office hours using local wall time. Place both files in the same route folder.",
    "// page.tsx\nimport styles from './demo.module.css'\nexport default function Page() {\n  return (\n    <input className={styles.sample} type=\"time\" min=\"09:00\" max=\"17:00\" aria-label=\"Appointment\" />\n  )\n}\n\n/* demo.module.css */\n.sample {\n  min-width:9rem;\n  padding:.75rem;\n  border-radius:.5rem;\n}"
   ],
   [
    "Input patterns",
    "Image upload",
    "Treat accept as a picker hint and validate files on the server. Place both files in the same route folder.",
    "// page.tsx\nimport styles from './demo.module.css'\nexport default function Page() {\n  return (\n    <input className={styles.sample} type=\"file\" accept=\"image/png,image/jpeg\" name=\"photo\" aria-label=\"Profile photo\" />\n  )\n}\n\n/* demo.module.css */\n.sample {\n  max-width:100%;\n  font-size:.875rem;\n  border:1px dashed currentColor;\n  padding:1rem;\n}"
   ],
   [
    "Input patterns",
    "Message box",
    "Allow vertical resizing while protecting the form width. Place both files in the same route folder.",
    "// page.tsx\nimport styles from './demo.module.css'\nexport default function Page() {\n  return (\n    <textarea className={styles.sample} name=\"message\" aria-label=\"Message\" maxLength={500}></textarea>\n  )\n}\n\n/* demo.module.css */\n.sample {\n  width:100%;\n  min-height:8rem;\n  resize:vertical;\n}"
   ],
   [
    "Input patterns",
    "Country dropdown",
    "Give each option a stable submitted value. Place both files in the same route folder.",
    "// page.tsx\nimport styles from './demo.module.css'\nexport default function Page() {\n  return (\n    <select className={styles.sample} name=\"country\" aria-label=\"Country\"><option value=\"IN\">India</option><option value=\"JP\">Japan</option></select>\n  )\n}\n\n/* demo.module.css */\n.sample {\n  min-width:10rem;\n  border:1px solid currentColor;\n  padding:.625rem;\n}"
   ],
   [
    "Input patterns",
    "Plan choices",
    "Group radio choices with a legend and a shared name. Place both files in the same route folder.",
    "// page.tsx\nimport styles from './demo.module.css'\nexport default function Page() {\n  return (\n    <fieldset className={styles.sample}><legend>Plan</legend><label><input type=\"radio\" name=\"plan\" value=\"free\"/> Free</label><label><input type=\"radio\" name=\"plan\" value=\"pro\"/> Pro</label></fieldset>\n  )\n}\n\n/* demo.module.css */\n.sample {\n  display:grid;\n  gap:.75rem;\n  padding:1rem;\n  border:1px solid currentColor;\n}"
   ],
   [
    "Accessible controls",
    "Checkbox label",
    "Wrap the input so the entire label toggles the option. Place both files in the same route folder.",
    "// page.tsx\nimport styles from './demo.module.css'\nexport default function Page() {\n  return (\n    <label className={styles.sample}><input type=\"checkbox\" name=\"alerts\"/> Send alerts</label>\n  )\n}\n\n/* demo.module.css */\n.sample {\n  display:inline-flex;\n  align-items:center;\n  gap:.5rem;\n  cursor:pointer;\n}"
   ],
   [
    "Accessible controls",
    "Range slider",
    "Use a range input for approximate values and include the bounds. Place both files in the same route folder.",
    "// page.tsx\nimport styles from './demo.module.css'\nexport default function Page() {\n  return (\n    <input className={styles.sample} type=\"range\" min={0} max={10} step={1} aria-label=\"Volume\" />\n  )\n}\n\n/* demo.module.css */\n.sample {\n  width:100%;\n  accent-color:currentColor;\n}"
   ],
   [
    "Accessible controls",
    "Read-only code",
    "Allow copying a reference while preventing edits. Place both files in the same route folder.",
    "// page.tsx\nimport styles from './demo.module.css'\nexport default function Page() {\n  return (\n    <input className={styles.sample} readOnly aria-label=\"Reference\" value=\"INV-7\" />\n  )\n}\n\n/* demo.module.css */\n.sample {\n  font-family:monospace;\n  user-select:all;\n  padding:.5rem;\n}"
   ],
   [
    "Accessible controls",
    "Submit order",
    "Give a primary action a large target and explicit type. Place both files in the same route folder.",
    "// page.tsx\nimport styles from './demo.module.css'\nexport default function Page() {\n  return (\n    <button className={styles.sample} type=\"submit\">Place order</button>\n  )\n}\n\n/* demo.module.css */\n.sample {\n  background:white;\n  color:black;\n  padding:.75rem 1.5rem;\n  font-weight:600;\n  border-radius:.5rem;\n}"
   ],
   [
    "Accessible controls",
    "Disabled action",
    "Use the native disabled attribute to prevent interaction. Place both files in the same route folder.",
    "// page.tsx\nimport styles from './demo.module.css'\nexport default function Page() {\n  return (\n    <button className={styles.sample} disabled type=\"button\">Saving…</button>\n  )\n}\n\n/* demo.module.css */\n.sample {\n  opacity:.6;\n  cursor:not-allowed;\n  min-height:2.75rem;\n}"
   ],
   [
    "Accessible controls",
    "Reset form",
    "Keep the reset action visually distinct from submission. Place both files in the same route folder.",
    "// page.tsx\nimport styles from './demo.module.css'\nexport default function Page() {\n  return (\n    <button className={styles.sample} type=\"reset\">Reset fields</button>\n  )\n}\n\n/* demo.module.css */\n.sample {\n  background:transparent;\n  color:inherit;\n  text-decoration:underline;\n  padding:.5rem;\n}"
   ],
   [
    "Accessible controls",
    "Expandable answer",
    "Use native disclosure behavior without a click handler. Place both files in the same route folder.",
    "// page.tsx\nimport styles from './demo.module.css'\nexport default function Page() {\n  return (\n    <details className={styles.sample}><summary>Shipping times</summary><p>Two days.</p></details>\n  )\n}\n\n/* demo.module.css */\n.sample {\n  border-bottom:1px solid currentColor;\n  padding-block:1rem;\n}"
   ],
   [
    "Accessible controls",
    "Live status",
    "Update an existing status region when an operation finishes. Place both files in the same route folder.",
    "// page.tsx\nimport styles from './demo.module.css'\nexport default function Page() {\n  return (\n    <p className={styles.sample} role=\"status\">Saved</p>\n  )\n}\n\n/* demo.module.css */\n.sample {\n  font-size:.875rem;\n  min-height:1.5rem;\n  font-weight:500;\n}"
   ],
   [
    "Accessible controls",
    "Validation alert",
    "Use an alert for an urgent error and include corrective text. Place both files in the same route folder.",
    "// page.tsx\nimport styles from './demo.module.css'\nexport default function Page() {\n  return (\n    <p className={styles.sample} role=\"alert\">Enter a valid date.</p>\n  )\n}\n\n/* demo.module.css */\n.sample {\n  border:2px solid currentColor;\n  padding:.75rem;\n  font-weight:600;\n}"
   ],
   [
    "Accessible controls",
    "Accessible progress",
    "Set max and value to report determinate completion. Place both files in the same route folder.",
    "// page.tsx\nimport styles from './demo.module.css'\nexport default function Page() {\n  return (\n    <progress className={styles.sample} value={65} max={100} aria-label=\"Upload\">65%</progress>\n  )\n}\n\n/* demo.module.css */\n.sample {\n  display:block;\n  width:100%;\n  height:.5rem;\n}"
   ],
   [
    "Media and links",
    "Avatar crop",
    "Reserve space before the portrait loads and preserve its proportions. Place both files in the same route folder.",
    "// page.tsx\nimport styles from './demo.module.css'\nexport default function Page() {\n  return (\n    <img className={styles.sample} src=\"/avatar.jpg\" alt=\"Ada\" width=\"64\" height=\"64\" />\n  )\n}\n\n/* demo.module.css */\n.sample {\n  width:4rem;\n  height:4rem;\n  object-fit:cover;\n  border-radius:50%;\n}"
   ],
   [
    "Media and links",
    "Lazy photograph",
    "Defer offscreen images and preserve the original aspect ratio. Place both files in the same route folder.",
    "// page.tsx\nimport styles from './demo.module.css'\nexport default function Page() {\n  return (\n    <img className={styles.sample} src=\"/lake.jpg\" alt=\"Lake at dusk\" loading=\"lazy\" width=\"800\" height=\"500\" />\n  )\n}\n\n/* demo.module.css */\n.sample {\n  display:block;\n  max-width:100%;\n  height:auto;\n}"
   ],
   [
    "Media and links",
    "Decorative banner",
    "An empty alt hides purely decorative imagery from screen readers. Place both files in the same route folder.",
    "// page.tsx\nimport styles from './demo.module.css'\nexport default function Page() {\n  return (\n    <img className={styles.sample} src=\"/texture.jpg\" alt=\"\" />\n  )\n}\n\n/* demo.module.css */\n.sample {\n  width:100%;\n  height:8rem;\n  object-fit:cover;\n  pointer-events:none;\n}"
   ],
   [
    "Media and links",
    "Captioned figure",
    "Connect the visible caption to its illustration. Place both files in the same route folder.",
    "// page.tsx\nimport styles from './demo.module.css'\nexport default function Page() {\n  return (\n    <figure className={styles.sample}><img src=\"/chart.png\" alt=\"Sales grew by 20%\"/><figcaption>Quarterly sales</figcaption></figure>\n  )\n}\n\n/* demo.module.css */\n.sample {\n  display:grid;\n  gap:.5rem;\n  text-align:center;\n}"
   ],
   [
    "Media and links",
    "Responsive video",
    "Supply a caption track and native playback controls. Place both files in the same route folder.",
    "// page.tsx\nimport styles from './demo.module.css'\nexport default function Page() {\n  return (\n    <video className={styles.sample} controls><source src=\"/demo.mp4\" type=\"video/mp4\"/><track kind=\"captions\" src=\"/demo.vtt\" label=\"English\" srcLang=\"en\"/></video>\n  )\n}\n\n/* demo.module.css */\n.sample {\n  aspect-ratio:16/9;\n  width:100%;\n  background:black;\n}"
   ],
   [
    "Media and links",
    "Audio player",
    "Provide a companion transcript for spoken content. Place both files in the same route folder.",
    "// page.tsx\nimport styles from './demo.module.css'\nexport default function Page() {\n  return (\n    <audio className={styles.sample} controls preload=\"metadata\" src=\"/lecture.ogg\">Audio unavailable</audio>\n  )\n}\n\n/* demo.module.css */\n.sample {\n  width:100%;\n  max-width:32rem;\n}"
   ],
   [
    "Media and links",
    "Embedded map",
    "Use a descriptive frame title and defer below-the-fold loading. Place both files in the same route folder.",
    "// page.tsx\nimport styles from './demo.module.css'\nexport default function Page() {\n  return (\n    <iframe className={styles.sample} title=\"Campus map\" src=\"/map\" loading=\"lazy\"></iframe>\n  )\n}\n\n/* demo.module.css */\n.sample {\n  width:100%;\n  height:18rem;\n  border:0;\n}"
   ],
   [
    "Media and links",
    "Download report",
    "Use the download hint for a same-origin file and include its format. Place both files in the same route folder.",
    "// page.tsx\nimport styles from './demo.module.css'\nexport default function Page() {\n  return (\n    <a className={styles.sample} href=\"/report.pdf\" download>Download PDF</a>\n  )\n}\n\n/* demo.module.css */\n.sample {\n  display:inline-flex;\n  align-items:center;\n  border:1px solid currentColor;\n  padding:.75rem;\n}"
   ],
   [
    "Media and links",
    "Phone link",
    "Use an international dialing URI while formatting the displayed number. Place both files in the same route folder.",
    "// page.tsx\nimport styles from './demo.module.css'\nexport default function Page() {\n  return (\n    <a className={styles.sample} href=\"tel:+12025550123\">+1 202 555 0123</a>\n  )\n}\n\n/* demo.module.css */\n.sample {\n  white-space:nowrap;\n  text-decoration:underline;\n  font-variant-numeric:tabular-nums;\n}"
   ],
   [
    "Media and links",
    "External guide",
    "Tell readers when a new browsing context will open. Place both files in the same route folder.",
    "// page.tsx\nimport styles from './demo.module.css'\nexport default function Page() {\n  return (\n    <a className={styles.sample} href=\"https://example.org\" target=\"_blank\" rel=\"noopener\">Guide (new tab)</a>\n  )\n}\n\n/* demo.module.css */\n.sample {\n  text-decoration:underline;\n  text-underline-offset:.25rem;\n  text-decoration-thickness:1px;\n}"
   ],
   [
    "Route recipes",
    "File response",
    "Return CSV content from app/export/route.ts with a download filename",
    "export function GET(){\n return new Response(\"id,name\\n1,Ada\",{headers:{\n \"Content-Type\":\"text/csv\",\n \"Content-Disposition\":'attachment; filename=\"users.csv\"'\n }})\n}"
   ],
   [
    "Route recipes",
    "Read request headers",
    "Inspect a request header inside an async server component",
    "import {headers} from \"next/headers\"\nconst language=(await headers()).get(\"accept-language\")"
   ],
   [
    "Route recipes",
    "Robots metadata",
    "Publish crawler preferences from app/robots.ts. This does not restrict access",
    "import type { MetadataRoute } from \"next\"\nexport default function robots():MetadataRoute.Robots {\n return {rules:{userAgent:\"*\",allow:\"/\",disallow:\"/draft/\"}}\n}"
   ],
   [
    "Route recipes",
    "Redirect old paths",
    "Configure a permanent migration in next.config.mjs",
    "export default {async redirects(){return [{source:\"/docs/:slug\",destination:\"/guide/:slug\",permanent:true}]}}"
   ],
   [
    "Route recipes",
    "Rewrite a route",
    "Keep the original browser URL while serving a different internal route",
    "export default {async rewrites(){return [{source:\"/help\",destination:\"/support\"}]}}"
   ],
   [
    "Route recipes",
    "Client query string",
    "Wrap this client component in Suspense when rendering a static page",
    "\"use client\"\nimport {useSearchParams} from \"next/navigation\"\nexport function Sort(){return <span>{useSearchParams().get(\"sort\")??\"date\"}</span>}"
   ],
   [
    "Route recipes",
    "Loading link preferences",
    "Disable automatic prefetch for a very long list of rarely visited links",
    "import Link from \"next/link\"\nconst link=<Link href=\"/archive\" prefetch={false}>Archive</Link>"
   ],
   [
    "Route recipes",
    "Preserve scroll",
    "Use a link with scroll disabled when changing a filter within a page",
    "import Link from \"next/link\"\nconst link=<Link href=\"?filter=recent\" scroll={false}>Recent</Link>"
   ],
   [
    "Route recipes",
    "Local font",
    "Co-locate a licensed woff2 file with the layout and apply the generated class",
    "import localFont from \"next/font/local\"\nconst body=localFont({src:\"./body.woff2\"})\nexport default function Layout({children}:{children:React.ReactNode}){return <div className={body.className}>{children}</div>}"
   ],
   [
    "Route recipes",
    "Route fallback",
    "Add app/not-found.tsx to help visitors recover from missing pages",
    "import Link from \"next/link\"\nexport default function Missing(){return <main><h1>Page missing</h1><Link href=\"/\">Go home</Link></main>}"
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
    "npm install tailwindcss @tailwindcss/cli\nnpx @tailwindcss/cli -i input.css -o output.css --watch"
   ],
   [
    "Setup",
    "Theme variables",
    "Theme namespaces generate utilities such as bg-ink and font-display.",
    "@import \"tailwindcss\";\n@theme {\n  --color-ink: #101010;\n  --font-display: \"Space Grotesk\", sans-serif;\n}"
   ],
   [
    "Setup",
    "Conditional classes",
    "Keep complete class names in source so the scanner can detect them.",
    "const variants = {\n  dark: \"bg-black text-white\",\n  light: \"bg-white text-black\"\n}\n<button className={variants[mode]}>Save</button>"
   ],
   [
    "Layout",
    "Spacing scale",
    "On the default scale 4 equals 1rem. Use x for horizontal and y for vertical spacing.",
    "<main class=\"mx-auto max-w-5xl px-4 py-8\">\n  <p class=\"mb-2\">Centered container</p>\n</main>"
   ],
   [
    "Layout",
    "Flex alignment",
    "Push actions to opposite edges. Gap works across wrapped lines.",
    "<nav class=\"flex flex-wrap items-center justify-between gap-4\">\n  <a href=\"/\">Home</a>\n  <button>Menu</button>\n</nav>"
   ],
   [
    "Layout",
    "Responsive grid",
    "Unprefixed styles apply everywhere. sm starts at 40rem and lg at 64rem by default.",
    "<div class=\"grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3\">\n  <article>One</article>\n  <article>Two</article>\n</div>"
   ],
   [
    "Layout",
    "Position & stacking",
    "Anchor the badge to a relative parent. Inset utilities use the spacing scale.",
    "<div class=\"relative\">\n  <img class=\"aspect-video w-full object-cover\" src=\"/a.jpg\" alt=\"Lake\">\n  <span class=\"absolute top-2 right-2 z-10 bg-white\">New</span>\n</div>"
   ],
   [
    "Layout",
    "Container queries",
    "An @md variant responds to its named or nearest container width.",
    "<div class=\"@container\">\n  <section class=\"flex flex-col @md:flex-row\">Content</section>\n</div>"
   ],
   [
    "Style",
    "Typography",
    "Combine size, weight, tracking and line height. Limit long copy with max-w-prose.",
    "<h1 class=\"text-4xl leading-tight font-bold tracking-tight\">Notes</h1>\n<p class=\"max-w-prose text-sm leading-6 text-neutral-600\">Body</p>"
   ],
   [
    "Style",
    "Borders & opacity",
    "A slash applies alpha to a color. Rounded corners and shadows use separate scales.",
    "<div class=\"rounded-xl border border-white/20 bg-black p-6 text-white shadow-lg\">\n  Panel\n</div>"
   ],
   [
    "Style",
    "Arbitrary values",
    "Brackets accept custom values. Underscores represent spaces in track definitions.",
    "<div class=\"grid grid-cols-[14rem_1fr] gap-[18px]\">\n  <aside>Index</aside><main>Content</main>\n</div>"
   ],
   [
    "Style",
    "Dark mode",
    "By default dark follows system preference. Override the variant for a manual ancestor class.",
    "/* In your stylesheet */\n@custom-variant dark (&:where(.dark, .dark *));\n/* HTML class list */\n /* bg-white text-black dark:bg-black dark:text-white */"
   ],
   [
    "States",
    "Interaction",
    "Pair hover styling with keyboard focus and an actual disabled attribute when unavailable.",
    "<button class=\"bg-black px-4 py-2 text-white hover:bg-neutral-800\n  focus-visible:outline-2 focus-visible:outline-offset-4 disabled:opacity-50\">\n  Save\n</button>"
   ],
   [
    "States",
    "Group hover",
    "A child can respond to a parent link being hovered or focused.",
    "<a class=\"group\" href=\"/notes\">\n  Notes <span class=\"group-hover:underline group-focus:underline\">Open</span>\n</a>"
   ],
   [
    "States",
    "Peer validation",
    "Place the peer before its sibling. The browser validates the email input.",
    "<label>Email\n  <input class=\"peer\" type=\"email\">\n  <span class=\"hidden peer-invalid:block\">Check the address</span>\n</label>"
   ],
   [
    "States",
    "Motion preferences",
    "Only animate when the user permits motion. Keep the text available to screen readers.",
    "<div role=\"status\">\n  <span class=\"block size-5 rounded-full border-2 border-t-transparent motion-safe:animate-spin\"></span>\n  <span class=\"sr-only\">Loading</span>\n</div>"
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
   ],
   [
    "Page structure",
    "Article column",
    "Keep long prose near 65 characters per line for easier reading.",
    "<article class=\"max-w-prose mx-auto\"><h2>Field notes</h2><p>We left before sunrise.</p></article>"
   ],
   [
    "Page structure",
    "Skip destination",
    "Give the main region a target for skip links and leave space for a fixed toolbar.",
    "<main class=\"scroll-mt-20\" id=\"content\" tabindex=\"-1\"><h1>Dashboard</h1></main>"
   ],
   [
    "Page structure",
    "Skip link",
    "Make the keyboard shortcut to main content visible and easy to activate.",
    "<a class=\"inline-block p-3 underline\" href=\"#content\">Skip to content</a>"
   ],
   [
    "Page structure",
    "Site header",
    "Separate the brand and account link across the available width.",
    "<header class=\"flex justify-between items-center\"><strong>Studio</strong><a href=\"/account\">Account</a></header>"
   ],
   [
    "Page structure",
    "Breadcrumb trail",
    "Name the navigation landmark and mark the current page.",
    "<nav class=\"flex gap-3 text-sm\" aria-label=\"Breadcrumb\"><a href=\"/\">Home</a><span aria-current=\"page\">Notes</span></nav>"
   ],
   [
    "Page structure",
    "Related links",
    "Use a complementary region for supporting content.",
    "<aside class=\"border-s-2 border-current ps-4\" aria-label=\"Related\"><a href=\"/guide\">Read the guide</a></aside>"
   ],
   [
    "Page structure",
    "Legal footer",
    "Group legal links at the end of a page and allow wrapping.",
    "<footer class=\"flex flex-wrap gap-6\"><a href=\"/terms\">Terms</a><a href=\"/privacy\">Privacy</a></footer>"
   ],
   [
    "Page structure",
    "Chapter section",
    "Connect the region to its heading using a unique ID.",
    "<section class=\"py-12 border-t border-current\" aria-labelledby=\"ch\"><h2 id=\"ch\">Chapter one</h2><p>Start here.</p></section>"
   ],
   [
    "Page structure",
    "Contact block",
    "Use address for contact details belonging to the page or article.",
    "<address class=\"not-italic leading-6\"><a href=\"mailto:team@example.com\">Contact the team</a></address>"
   ],
   [
    "Page structure",
    "Topic break",
    "Separate shifts in topic without introducing a new heading.",
    "<hr class=\"border-0 border-t border-dashed border-current my-8\">"
   ],
   [
    "Readable text",
    "Balanced headline",
    "Balance a short heading across lines without forcing breaks.",
    "<h1 class=\"text-balance text-4xl font-bold\">Build a better reading list</h1>"
   ],
   [
    "Readable text",
    "Lead paragraph",
    "Use generous line spacing for introductory copy.",
    "<p class=\"text-lg leading-[1.75]\">Keep your favorite essays in one place.</p>"
   ],
   [
    "Readable text",
    "Inline shortcut",
    "Differentiate a keyboard key from surrounding prose.",
    "<kbd class=\"border border-current rounded p-1 font-mono\">Esc</kbd>"
   ],
   [
    "Readable text",
    "Code sample",
    "Preserve indentation and scroll long lines inside the code block.",
    "<pre class=\"whitespace-pre overflow-x-auto p-4 bg-neutral-900 text-white\"><code>npm run build</code></pre>"
   ],
   [
    "Readable text",
    "Highlight match",
    "Use mark for text relevant to a search result.",
    "<mark class=\"bg-white text-black px-1\">invoice</mark>"
   ],
   [
    "Readable text",
    "Deleted price",
    "Use del to show a removed value without relying on color.",
    "<del class=\"line-through decoration-2\">$99</del>"
   ],
   [
    "Readable text",
    "Inserted text",
    "Use ins for newly added wording and offset the underline.",
    "<ins class=\"underline underline-offset-4\">Free delivery</ins>"
   ],
   [
    "Readable text",
    "Machine date",
    "Supply an ISO date alongside the human-friendly version.",
    "<time class=\"tabular-nums whitespace-nowrap\" datetime=\"2026-04-05\">5 April 2026</time>"
   ],
   [
    "Readable text",
    "Abbreviation hint",
    "Expand important abbreviations in surrounding prose too.",
    "<abbr class=\"underline decoration-dotted cursor-help\" title=\"Application Programming Interface\">API</abbr>"
   ],
   [
    "Readable text",
    "Block quotation",
    "Link the source through cite and keep attribution visible in surrounding text.",
    "<blockquote class=\"mx-0 p-5 italic border-s-4 border-current\" cite=\"/interview\"><p>Make time to read.</p></blockquote>"
   ],
   [
    "Lists and grids",
    "Checklist",
    "Use an unordered list for items without a required order.",
    "<ul class=\"list-disc ps-6 leading-8\"><li>Backup</li><li>Review</li></ul>"
   ],
   [
    "Lists and grids",
    "Numbered procedure",
    "Use an ordered list when sequence matters.",
    "<ol class=\"list-decimal list-inside grid gap-2\"><li>Compile</li><li>Test</li></ol>"
   ],
   [
    "Lists and grids",
    "Definition pairs",
    "Put terms in the first column and their definitions in the second.",
    "<dl class=\"grid grid-cols-[auto_1fr] gap-4\"><dt>CPU</dt><dd>Processor</dd><dt>RAM</dt><dd>Memory</dd></dl>"
   ],
   [
    "Lists and grids",
    "Product tiles",
    "Fit more items automatically as space increases.",
    "<ul class=\"grid grid-cols-[repeat(auto-fit,minmax(min(12rem,100%),1fr))] gap-4 list-none\"><li>Notebook</li><li>Pencil</li></ul>"
   ],
   [
    "Lists and grids",
    "Wrapping tags",
    "Wrap labels onto another line instead of clipping them.",
    "<ul class=\"flex flex-wrap gap-2 list-none p-0\" aria-label=\"Tags\"><li>Books</li><li>Art</li></ul>"
   ],
   [
    "Lists and grids",
    "Ranked results",
    "Start numbering at the correct offset on the second results page.",
    "<ol class=\"list-decimal pl-8 tabular-nums\" start=\"11\"><li>Lake</li><li>River</li></ol>"
   ],
   [
    "Lists and grids",
    "Invoice table",
    "Use column headers and a caption for screen reader navigation.",
    "<table class=\"border-collapse w-full tabular-nums\"><caption>Orders</caption><thead><tr><th scope=\"col\">Item</th><th scope=\"col\">Qty</th></tr></thead><tbody><tr><td>Tea</td><td>2</td></tr></tbody></table>"
   ],
   [
    "Lists and grids",
    "Comparison table",
    "A fixed layout keeps equal column widths across rows.",
    "<table class=\"table-fixed w-full text-left\"><tbody><tr><th scope=\"row\">Free</th><td>2 GB</td></tr><tr><th scope=\"row\">Pro</th><td>50 GB</td></tr></tbody></table>"
   ],
   [
    "Lists and grids",
    "Horizontal menu",
    "Allow a long set of navigation links to scroll locally.",
    "<nav class=\"flex overflow-x-auto whitespace-nowrap gap-8\" aria-label=\"Topics\"><a href=\"#a\">Archives</a><a href=\"#b\">Books</a></nav>"
   ],
   [
    "Lists and grids",
    "Action menu",
    "Use a list of actions with native buttons inside a form.",
    "<menu class=\"flex justify-end gap-3 list-none\"><li><button type=\"reset\">Reset</button></li><li><button type=\"submit\">Apply</button></li></menu>"
   ],
   [
    "Input patterns",
    "Email field",
    "Enable email validation and supply a label for assistive technology.",
    "<input class=\"w-full p-3 border border-current\" aria-label=\"Email\" type=\"email\" name=\"email\" autocomplete=\"email\" required>"
   ],
   [
    "Input patterns",
    "Phone field",
    "Offer a telephone keyboard without forcing one national format.",
    "<input class=\"tabular-nums tracking-wider\" type=\"tel\" name=\"phone\" aria-label=\"Phone\" autocomplete=\"tel\">"
   ],
   [
    "Input patterns",
    "Quantity field",
    "Use min and step for whole units and repeat validation on the server.",
    "<input class=\"w-24 text-right p-2\" type=\"number\" min=\"1\" step=\"1\" name=\"qty\" aria-label=\"Quantity\">"
   ],
   [
    "Input patterns",
    "Search form",
    "Use a named field so a GET request includes the query.",
    "<form class=\"flex gap-2 items-stretch\" action=\"/search\" method=\"get\"><input type=\"search\" name=\"q\" aria-label=\"Search\"/><button>Find</button></form>"
   ],
   [
    "Input patterns",
    "Date picker",
    "Use ISO dates for bounds even when browsers localize the control.",
    "<input class=\"scheme-dark p-2 bg-neutral-900 text-white\" type=\"date\" min=\"2025-01-01\" aria-label=\"Arrival\" name=\"arrival\">"
   ],
   [
    "Input patterns",
    "Appointment time",
    "Limit selections to office hours using local wall time.",
    "<input class=\"min-w-36 p-3 rounded-lg\" type=\"time\" min=\"09:00\" max=\"17:00\" aria-label=\"Appointment\">"
   ],
   [
    "Input patterns",
    "Image upload",
    "Treat accept as a picker hint and validate files on the server.",
    "<input class=\"max-w-full text-sm border border-dashed border-current p-4\" type=\"file\" accept=\"image/png,image/jpeg\" name=\"photo\" aria-label=\"Profile photo\">"
   ],
   [
    "Input patterns",
    "Message box",
    "Allow vertical resizing while protecting the form width.",
    "<textarea class=\"w-full min-h-32 resize-y\" name=\"message\" aria-label=\"Message\" maxlength=\"500\"></textarea>"
   ],
   [
    "Input patterns",
    "Country dropdown",
    "Give each option a stable submitted value.",
    "<select class=\"min-w-40 border border-current p-2.5\" name=\"country\" aria-label=\"Country\"><option value=\"IN\">India</option><option value=\"JP\">Japan</option></select>"
   ],
   [
    "Input patterns",
    "Plan choices",
    "Group radio choices with a legend and a shared name.",
    "<fieldset class=\"grid gap-3 p-4 border border-current\"><legend>Plan</legend><label><input type=\"radio\" name=\"plan\" value=\"free\"/> Free</label><label><input type=\"radio\" name=\"plan\" value=\"pro\"/> Pro</label></fieldset>"
   ],
   [
    "Accessible controls",
    "Checkbox label",
    "Wrap the input so the entire label toggles the option.",
    "<label class=\"inline-flex items-center gap-2 cursor-pointer\"><input type=\"checkbox\" name=\"alerts\"/> Send alerts</label>"
   ],
   [
    "Accessible controls",
    "Range slider",
    "Use a range input for approximate values and include the bounds.",
    "<input class=\"w-full accent-current\" type=\"range\" min=\"0\" max=\"10\" step=\"1\" aria-label=\"Volume\">"
   ],
   [
    "Accessible controls",
    "Read-only code",
    "Allow copying a reference while preventing edits.",
    "<input class=\"font-mono select-all p-2\" readonly aria-label=\"Reference\" value=\"INV-7\">"
   ],
   [
    "Accessible controls",
    "Submit order",
    "Give a primary action a large target and explicit type.",
    "<button class=\"bg-white text-black py-3 px-6 font-semibold rounded-lg\" type=\"submit\">Place order</button>"
   ],
   [
    "Accessible controls",
    "Disabled action",
    "Use the native disabled attribute to prevent interaction.",
    "<button class=\"opacity-60 cursor-not-allowed min-h-11\" disabled type=\"button\">Saving…</button>"
   ],
   [
    "Accessible controls",
    "Reset form",
    "Keep the reset action visually distinct from submission.",
    "<button class=\"bg-transparent text-inherit underline p-2\" type=\"reset\">Reset fields</button>"
   ],
   [
    "Accessible controls",
    "Expandable answer",
    "Use native disclosure behavior without a click handler.",
    "<details class=\"border-b border-current py-4\"><summary>Shipping times</summary><p>Two days.</p></details>"
   ],
   [
    "Accessible controls",
    "Live status",
    "Update an existing status region when an operation finishes.",
    "<p class=\"text-sm min-h-6 font-medium\" role=\"status\">Saved</p>"
   ],
   [
    "Accessible controls",
    "Validation alert",
    "Use an alert for an urgent error and include corrective text.",
    "<p class=\"border-2 border-current p-3 font-semibold\" role=\"alert\">Enter a valid date.</p>"
   ],
   [
    "Accessible controls",
    "Accessible progress",
    "Set max and value to report determinate completion.",
    "<progress class=\"block w-full h-2\" value=\"65\" max=\"100\" aria-label=\"Upload\">65%</progress>"
   ],
   [
    "Media and links",
    "Avatar crop",
    "Reserve space before the portrait loads and preserve its proportions.",
    "<img class=\"size-16 object-cover rounded-full\" src=\"/avatar.jpg\" alt=\"Ada\" width=\"64\" height=\"64\">"
   ],
   [
    "Media and links",
    "Lazy photograph",
    "Defer offscreen images and preserve the original aspect ratio.",
    "<img class=\"block max-w-full h-auto\" src=\"/lake.jpg\" alt=\"Lake at dusk\" loading=\"lazy\" width=\"800\" height=\"500\">"
   ],
   [
    "Media and links",
    "Decorative banner",
    "An empty alt hides purely decorative imagery from screen readers.",
    "<img class=\"w-full h-32 object-cover pointer-events-none\" src=\"/texture.jpg\" alt=\"\">"
   ],
   [
    "Media and links",
    "Captioned figure",
    "Connect the visible caption to its illustration.",
    "<figure class=\"grid gap-2 text-center\"><img src=\"/chart.png\" alt=\"Sales grew by 20%\"/><figcaption>Quarterly sales</figcaption></figure>"
   ],
   [
    "Media and links",
    "Responsive video",
    "Supply a caption track and native playback controls.",
    "<video class=\"aspect-video w-full bg-black\" controls><source src=\"/demo.mp4\" type=\"video/mp4\"/><track kind=\"captions\" src=\"/demo.vtt\" label=\"English\" srcLang=\"en\"/></video>"
   ],
   [
    "Media and links",
    "Audio player",
    "Provide a companion transcript for spoken content.",
    "<audio class=\"w-full max-w-lg\" controls preload=\"metadata\" src=\"/lecture.ogg\">Audio unavailable</audio>"
   ],
   [
    "Media and links",
    "Embedded map",
    "Use a descriptive frame title and defer below-the-fold loading.",
    "<iframe class=\"w-full h-72 border-0\" title=\"Campus map\" src=\"/map\" loading=\"lazy\"></iframe>"
   ],
   [
    "Media and links",
    "Download report",
    "Use the download hint for a same-origin file and include its format.",
    "<a class=\"inline-flex items-center border border-current p-3\" href=\"/report.pdf\" download>Download PDF</a>"
   ],
   [
    "Media and links",
    "Phone link",
    "Use an international dialing URI while formatting the displayed number.",
    "<a class=\"whitespace-nowrap underline tabular-nums\" href=\"tel:+12025550123\">+1 202 555 0123</a>"
   ],
   [
    "Media and links",
    "External guide",
    "Tell readers when a new browsing context will open.",
    "<a class=\"underline underline-offset-4 decoration-1\" href=\"https://example.org\" target=\"_blank\" rel=\"noopener\">Guide (new tab)</a>"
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
    "g++ -std=c++20 -Wall -Wextra -Wpedantic main.cpp -o demo\n./demo"
   ],
   [
    "Basics",
    "Program structure",
    "Place later statements inside main and move their includes above it.",
    "#include <iostream>\n#include <string>\nint main() {\n    std::string name;\n    if (std::getline(std::cin, name))\n        std::cout << \"Hi \" << name << '\\n';\n}"
   ],
   [
    "Basics",
    "Initialization & casts",
    "Brace initialization rejects narrowing. Cast before dividing to keep the fraction.",
    "constexpr int size{8};\nauto half = 5 / 2; // 2\ndouble ratio = static_cast<double>(5) / 2; // 2.5"
   ],
   [
    "Basics",
    "References & pointers",
    "A reference aliases an object. A pointer can be null. Check before dereferencing.",
    "int n{5};\nint& ref = n;\nref += 1;\nint* p = &n;\nif (p) *p += 1; // n is 7"
   ],
   [
    "Basics",
    "Functions & const",
    "Pass large read-only objects by const reference. Define functions outside main.",
    "#include <string>\nbool empty(const std::string& text) {\n    return text.empty();\n}"
   ],
   [
    "Containers",
    "Vector",
    "Dynamic contiguous storage. at checks bounds. Growth may invalidate references.",
    "#include <vector>\nstd::vector<int> v{1, 2};\nv.reserve(10);\nv.push_back(3);\nfor (auto& x : v) x *= 2;\nint last = v.at(2); // 6"
   ],
   [
    "Containers",
    "Array & span",
    "An array owns fixed-size storage. A span borrows it and must not outlive it.",
    "#include <array>\n#include <span>\nstd::array<int, 3> a{4, 5, 6};\nstd::span<int> view{a};\nview[0] = 9; // a[0] is 9"
   ],
   [
    "Containers",
    "Hash maps",
    "Subscript inserts missing keys. Use contains or find for read-only lookups.",
    "#include <unordered_map>\n#include <string>\nstd::unordered_map<std::string, int> freq;\nfor (auto word : {\"a\", \"b\", \"a\"}) ++freq[word];\nbool found = freq.contains(\"a\");"
   ],
   [
    "Containers",
    "Ordered sets",
    "Keys stay sorted and unique. lower_bound finds the first key at least as large.",
    "#include <set>\nstd::set<int> ids{7, 2, 7, 5};\nauto it = ids.lower_bound(4);\nif (it != ids.end()) {\n    int next = *it; // 5\n}"
   ],
   [
    "Algorithms",
    "Sort & search",
    "Binary search requires matching sort order. Ranges algorithms accept whole containers.",
    "#include <algorithm>\n#include <vector>\nstd::vector<int> v{4, 1, 3};\nstd::ranges::sort(v);\nbool has = std::ranges::binary_search(v, 3);"
   ],
   [
    "Algorithms",
    "Lambdas & erase",
    "Capture the threshold by value. erase_if removes matching elements in place.",
    "#include <vector>\nstd::vector<int> v{1, 4, 8};\nint limit = 5;\nstd::erase_if(v, [limit](int x) { return x < limit; });\n// v contains 8"
   ],
   [
    "Algorithms",
    "Accumulate",
    "The initial value determines the accumulator type. Use 0LL for a long long sum.",
    "#include <numeric>\n#include <vector>\nstd::vector<int> v{1, 2, 3};\nauto total = std::accumulate(v.begin(), v.end(), 0LL);"
   ],
   [
    "Lifetime",
    "Unique ownership",
    "Move the smart pointer to transfer ownership. The destination releases storage on destruction.",
    "#include <memory>\n#include <utility>\nauto a = std::make_unique<int>(42);\nauto b = std::move(a); // a is now null"
   ],
   [
    "Lifetime",
    "Optional results",
    "Represent absence explicitly. Use value_or for a fallback.",
    "#include <optional>\nstd::optional<int> result;\nint first = result.value_or(-1);\nresult = 42;\nif (result) ++(*result);"
   ],
   [
    "Lifetime",
    "Classes & constructors",
    "Initialize members in declaration order. A const method can be called on const objects.",
    "class Point {\n    int x_, y_;\npublic:\n    Point(int x, int y) : x_{x}, y_{y} {}\n    int x() const { return x_; }\n};"
   ],
   [
    "Lifetime",
    "File streams",
    "The stream closes on scope exit. Test the read operation directly to avoid stale lines.",
    "#include <fstream>\n#include <iostream>\n#include <string>\nstd::ifstream file{\"notes.txt\"};\nstd::string line;\nwhile (std::getline(file, line))\n    std::cout << line << '\\n';"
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
   ],
   [
    "Text operations",
    "Count label characters",
    "Expected result: 8. Spaces count too.",
    "#include <iostream>\n#include <string>\nint main() {\n  std::cout << std::boolalpha << (std::string(\"Tea time\").size()) << \"\\n\";\n}"
   ],
   [
    "Text operations",
    "Extract a prefix",
    "Expected result: \"Tea\". Keep the first three letters.",
    "#include <iostream>\n#include <string>\nint main() {\n  std::cout << std::boolalpha << (std::string(\"Tea time\").substr(0,3)) << \"\\n\";\n}"
   ],
   [
    "Text operations",
    "Read a suffix",
    "Expected result: \"time\". Take four characters from the right.",
    "#include <iostream>\n#include <string>\nint main() {\n  std::cout << std::boolalpha << (std::string(\"Tea time\").substr(4)) << \"\\n\";\n}"
   ],
   [
    "Text operations",
    "Pick a middle character",
    "Expected result: \"e\". PostgreSQL counts positions from one.",
    "#include <iostream>\n#include <string>\nint main() {\n  std::cout << std::boolalpha << (std::string(\"Tea time\").at(1)) << \"\\n\";\n}"
   ],
   [
    "Text operations",
    "Uppercase a code",
    "Expected result: \"TEA\". For locale-sensitive identifiers choose an explicit locale.",
    "#include <iostream>\n#include <string>\n#include <cctype>\nint main(){\n  std::string s=\"tea\";\n  for(auto& ch:s) ch=char(std::toupper(static_cast<unsigned char>(ch)));\n  std::cout << s;\n}"
   ],
   [
    "Text operations",
    "Lowercase a tag",
    "Expected result: \"tea\". Normalize case before grouping tags.",
    "#include <iostream>\n#include <string>\n#include <cctype>\nint main(){\n  std::string s=\"Tea\";\n  for(auto& ch:s) ch=char(std::tolower(static_cast<unsigned char>(ch)));\n  std::cout << s;\n}"
   ],
   [
    "Text operations",
    "Strip padding",
    "Expected result: \"tea\". Preserve internal spaces.",
    "#include <iostream>\n#include <string>\nint main(){\n  std::string s=\" tea \";\n  auto a=s.find_first_not_of(' ');\n  auto b=s.find_last_not_of(' ');\n  std::cout << (a==s.npos ? \"\" : s.substr(a,b-a+1));\n}"
   ],
   [
    "Text operations",
    "Replace a token",
    "Expected result: \"Bed time\". Replace the leading word without changing the suffix.",
    "#include <iostream>\n#include <string>\nint main() {\n  std::cout << std::boolalpha << (std::string(\"Tea time\").replace(0,3,\"Bed\")) << \"\\n\";\n}"
   ],
   [
    "Text operations",
    "Find a separator",
    "Expected result: 3. Normalize the result to a zero-based offset.",
    "#include <iostream>\n#include <string>\nint main() {\n  std::cout << std::boolalpha << (std::string(\"Tea time\").find(' ')) << \"\\n\";\n}"
   ],
   [
    "Text operations",
    "Locate the last match",
    "Expected result: 7. The final e occurs at index seven.",
    "#include <iostream>\n#include <string>\nint main() {\n  std::cout << std::boolalpha << (std::string(\"Tea time\").rfind('e')) << \"\\n\";\n}"
   ],
   [
    "Text operations",
    "Repeat a separator",
    "Expected result: \"----\". Build a short divider without a loop.",
    "#include <iostream>\n#include <string>\nint main() {\n  std::cout << std::boolalpha << (std::string(4,'-')) << \"\\n\";\n}"
   ],
   [
    "Text operations",
    "Pad an invoice ID",
    "Expected result: \"007\". Keep identifiers as text to preserve leading zeros.",
    "#include <iostream>\n#include <iomanip>\nint main(){ std::cout << std::setfill('0') << std::setw(3) << 7; }"
   ],
   [
    "Text operations",
    "Build a filename",
    "Expected result: \"tea.csv\". Join a stem with its extension.",
    "#include <iostream>\n#include <string>\nint main() {\n  std::cout << std::boolalpha << (std::string(\"tea\")+\".csv\") << \"\\n\";\n}"
   ],
   [
    "Text operations",
    "Interpolate a ticket number",
    "Expected result: \"ID-42\". Convert an integer to display text.",
    "#include <iostream>\nint main() {\n  std::cout << std::boolalpha << (\"ID-\"+std::to_string(42)) << \"\\n\";\n}"
   ],
   [
    "Text operations",
    "Read an ASCII code",
    "Expected result: 65. Capital A maps to decimal 65.",
    "#include <iostream>\nint main() {\n  std::cout << std::boolalpha << (int('A')) << \"\\n\";\n}"
   ],
   [
    "Text operations",
    "Decode an ASCII code",
    "Expected result: \"B\". Use a valid character value.",
    "#include <iostream>\nint main() {\n  std::cout << std::boolalpha << (char(66)) << \"\\n\";\n}"
   ],
   [
    "Text operations",
    "Parse a signed integer",
    "Expected result: -12. Reject malformed input at a validation boundary.",
    "#include <iostream>\nint main() {\n  std::cout << std::boolalpha << (std::stoi(\"-12\")) << \"\\n\";\n}"
   ],
   [
    "Text operations",
    "Parse hexadecimal",
    "Expected result: 255. FF is the maximum unsigned byte.",
    "#include <iostream>\nint main() {\n  std::cout << std::boolalpha << (std::stoi(\"FF\",nullptr,16)) << \"\\n\";\n}"
   ],
   [
    "Text operations",
    "Print a hex color channel",
    "Expected result: \"ff\". Use lowercase hex for a CSS component.",
    "#include <iostream>\nint main(){ std::cout << std::hex << 255; }"
   ],
   [
    "Text operations",
    "Extract a username",
    "Expected result: \"ada\". Take text before the first delimiter.",
    "#include <iostream>\n#include <string>\nint main() {\n  std::cout << std::boolalpha << (std::string(\"ada!x\").substr(0,std::string(\"ada!x\").find('!'))) << \"\\n\";\n}"
   ],
   [
    "Number operations",
    "Distance from zero",
    "Expected result: 17. Remove the sign of a difference.",
    "#include <iostream>\n#include <cmath>\nint main() {\n  std::cout << std::boolalpha << (std::abs(-17)) << \"\\n\";\n}"
   ],
   [
    "Number operations",
    "Cap a batch size",
    "Expected result: 100. Prevent a request from exceeding 100.",
    "#include <iostream>\n#include <algorithm>\nint main() {\n  std::cout << std::boolalpha << (std::min(240,100)) << \"\\n\";\n}"
   ],
   [
    "Number operations",
    "Enforce a lower bound",
    "Expected result: 0. A stock count cannot fall below zero.",
    "#include <iostream>\n#include <algorithm>\nint main() {\n  std::cout << std::boolalpha << (std::max(-5,0)) << \"\\n\";\n}"
   ],
   [
    "Number operations",
    "Clamp a slider",
    "Expected result: 10. Restrict to the closed interval 0 through 10.",
    "#include <iostream>\n#include <algorithm>\nint main() {\n  std::cout << std::boolalpha << (std::clamp(12,0,10)) << \"\\n\";\n}"
   ],
   [
    "Number operations",
    "Count pages",
    "Expected result: 4. A partial page still needs a slot.",
    "#include <iostream>\n#include <cmath>\nint main() {\n  std::cout << std::boolalpha << (std::ceil(31/10.0)) << \"\\n\";\n}"
   ],
   [
    "Number operations",
    "Floor negative coordinates",
    "Expected result: -3. Floor moves toward negative infinity.",
    "#include <iostream>\n#include <cmath>\nint main() {\n  std::cout << std::boolalpha << (std::floor(-2.2)) << \"\\n\";\n}"
   ],
   [
    "Number operations",
    "Truncate toward zero",
    "Expected result: -2. Drop fractional digits without rounding.",
    "#include <iostream>\nint main() {\n  std::cout << std::boolalpha << ((int)-2.9) << \"\\n\";\n}"
   ],
   [
    "Number operations",
    "Round a reading",
    "Expected result: 4. Halfway rounding policies differ across languages.",
    "#include <iostream>\n#include <cmath>\nint main() {\n  std::cout << std::boolalpha << (std::round(3.8)) << \"\\n\";\n}"
   ],
   [
    "Number operations",
    "Square root",
    "Expected result: 9. Use a nonnegative area to find a square edge.",
    "#include <iostream>\n#include <cmath>\nint main() {\n  std::cout << std::boolalpha << (std::sqrt(81)) << \"\\n\";\n}"
   ],
   [
    "Number operations",
    "Exponential growth",
    "Expected result: 64. Double a quantity over six periods.",
    "#include <iostream>\n#include <cmath>\nint main() {\n  std::cout << std::boolalpha << (std::pow(2,6)) << \"\\n\";\n}"
   ],
   [
    "Number operations",
    "Decimal order",
    "Expected result: 3. Count powers of ten in a positive input.",
    "#include <iostream>\n#include <cmath>\nint main() {\n  std::cout << std::boolalpha << (std::log10(1000)) << \"\\n\";\n}"
   ],
   [
    "Number operations",
    "Find a bucket",
    "Expected result: 2. Modulo maps a positive ID into five partitions.",
    "#include <iostream>\nint main() {\n  std::cout << std::boolalpha << (37%5) << \"\\n\";\n}"
   ],
   [
    "Number operations",
    "Normalize a negative index",
    "Expected result: 6. Wrap backward into a seven-day cycle.",
    "#include <iostream>\nint main() {\n  std::cout << std::boolalpha << (((-1%7)+7)%7) << \"\\n\";\n}"
   ],
   [
    "Number operations",
    "Compute a midpoint",
    "Expected result: 15. Divide the difference before adding the lower bound.",
    "#include <iostream>\n#include <numeric>\nint main() {\n  std::cout << std::boolalpha << (std::midpoint(10,20)) << \"\\n\";\n}"
   ],
   [
    "Number operations",
    "Convert Celsius",
    "Expected result: 77. Use floating division for fractional temperatures.",
    "#include <iostream>\nint main() {\n  std::cout << std::boolalpha << (25*1.8+32) << \"\\n\";\n}"
   ],
   [
    "Number operations",
    "Calculate a discount",
    "Expected result: 850. Work in cents and define rounding for fractional cents.",
    "#include <iostream>\nint main() {\n  std::cout << std::boolalpha << (1000*85/100) << \"\\n\";\n}"
   ],
   [
    "Number operations",
    "Set a permission bit",
    "Expected result: 5. Bitwise OR keeps existing flags.",
    "#include <iostream>\nint main() {\n  std::cout << std::boolalpha << (4|1) << \"\\n\";\n}"
   ],
   [
    "Number operations",
    "Mask low bits",
    "Expected result: 11. Keep only the last four bits.",
    "#include <iostream>\nint main() {\n  std::cout << std::boolalpha << (171 & 15) << \"\\n\";\n}"
   ],
   [
    "Number operations",
    "Shift a bit left",
    "Expected result: 32. Create a mask at zero-based bit five.",
    "#include <iostream>\nint main() {\n  std::cout << std::boolalpha << (1<<5) << \"\\n\";\n}"
   ],
   [
    "Number operations",
    "Extract a high byte",
    "Expected result: 18. Discard eight low bits from a positive 16-bit value.",
    "#include <iostream>\nint main() {\n  std::cout << std::boolalpha << (4660>>8) << \"\\n\";\n}"
   ],
   [
    "Data checks",
    "Match a prefix",
    "Expected result: true. Use a case-sensitive comparison.",
    "#include <iostream>\n#include <string>\nint main() {\n  std::cout << std::boolalpha << (std::string(\"Tea time\").starts_with(\"Tea\")) << \"\\n\";\n}"
   ],
   [
    "Data checks",
    "Match an extension",
    "Expected result: true. Validate the suffix separately from the file contents.",
    "#include <iostream>\n#include <string>\nint main() {\n  std::cout << std::boolalpha << (std::string(\"data.csv\").ends_with(\".csv\")) << \"\\n\";\n}"
   ],
   [
    "Data checks",
    "Contains a phrase",
    "Expected result: true. Search for a literal substring.",
    "#include <iostream>\n#include <string>\nint main() {\n  std::cout << std::boolalpha << (std::string(\"Tea time\").find(\"time\")!=std::string::npos) << \"\\n\";\n}"
   ],
   [
    "Data checks",
    "Reject blank fields",
    "Expected result: false. Whitespace alone does not supply a name.",
    "#include <iostream>\n#include <string>\nint main() {\n  std::cout << std::boolalpha << (std::string(\"  \").find_first_not_of(' ')!=std::string::npos) << \"\\n\";\n}"
   ],
   [
    "Data checks",
    "Exact string equality",
    "Expected result: false. Case differences matter here.",
    "#include <iostream>\n#include <string>\nint main() {\n  std::cout << std::boolalpha << (std::string(\"Yes\")==\"yes\") << \"\\n\";\n}"
   ],
   [
    "Data checks",
    "Compare normalized labels",
    "Expected result: true. Ignore ASCII case for this tag.",
    "#include <iostream>\n#include <string>\n#include <cctype>\nint main(){\n  std::string s=\"RED\";\n  for(auto& ch:s) ch=char(std::tolower(static_cast<unsigned char>(ch)));\n  std::cout << std::boolalpha << (s==\"red\");\n}"
   ],
   [
    "Data checks",
    "Check even parity",
    "Expected result: true. An even number has remainder zero.",
    "#include <iostream>\nint main() {\n  std::cout << std::boolalpha << (42%2==0) << \"\\n\";\n}"
   ],
   [
    "Data checks",
    "Bound a port",
    "Expected result: true. Both endpoints are valid.",
    "#include <iostream>\nint main() {\n  std::cout << std::boolalpha << (443>=1 && 443<=65535) << \"\\n\";\n}"
   ],
   [
    "Data checks",
    "Half-open interval",
    "Expected result: false. Exclude the first minute of the next window.",
    "#include <iostream>\nint main() {\n  std::cout << std::boolalpha << (60>=0 && 60<60) << \"\\n\";\n}"
   ],
   [
    "Data checks",
    "Weekend rule",
    "Expected result: true. Number weekdays from Monday as one.",
    "#include <iostream>\nint main() {\n  std::cout << std::boolalpha << (7==6 || 7==7) << \"\\n\";\n}"
   ],
   [
    "Data checks",
    "Test a feature flag",
    "Expected result: false. Check for a nonzero masked result.",
    "#include <iostream>\nint main() {\n  std::cout << std::boolalpha << ((5&2)!=0) << \"\\n\";\n}"
   ],
   [
    "Data checks",
    "Power of two",
    "Expected result: true. A positive power of two has exactly one set bit.",
    "#include <iostream>\n#include <bit>\nint main() {\n  std::cout << std::boolalpha << (std::has_single_bit(16u)) << \"\\n\";\n}"
   ],
   [
    "Data checks",
    "Tolerance check",
    "Expected result: true. Allow a small absolute error near the expected value.",
    "#include <iostream>\n#include <cmath>\nint main() {\n  std::cout << std::boolalpha << (std::abs(.1+.2-.3)<1e-8) << \"\\n\";\n}"
   ],
   [
    "Data checks",
    "Check leap year",
    "Expected result: true. Century years need the additional 400-year rule.",
    "#include <iostream>\n#include <chrono>\nint main() {\n  std::cout << std::boolalpha << (std::chrono::year{2000}.is_leap()) << \"\\n\";\n}"
   ],
   [
    "Collections lab",
    "Count items",
    "Expected result: 4. Duplicate values still contribute to length.",
    "#include <iostream>\n#include <vector>\nint main() {\n  std::cout << std::boolalpha << (std::vector<int>{2,3,3,4}.size()) << \"\\n\";\n}"
   ],
   [
    "Collections lab",
    "Count unique IDs",
    "Expected result: 3. Collapse duplicates before counting.",
    "#include <iostream>\n#include <set>\nint main() {\n  std::cout << std::boolalpha << (std::set<int>{2,3,3,4}.size()) << \"\\n\";\n}"
   ],
   [
    "Collections lab",
    "Add a series",
    "Expected result: 10. Start the accumulator at zero.",
    "#include <iostream>\n#include <numeric>\nint main() {\n  std::vector v{2,3,5};\n  std::cout << std::boolalpha << (std::reduce(v.begin(),v.end(),0)) << \"\\n\";\n}"
   ],
   [
    "Collections lab",
    "Count matching values",
    "Expected result: 2. Count occurrences rather than distinct keys.",
    "#include <iostream>\n#include <vector>\n#include <algorithm>\nint main() {\n  std::cout << std::boolalpha << (std::ranges::count(std::vector{2,3,3,4},3)) << \"\\n\";\n}"
   ],
   [
    "Collections lab",
    "Check membership",
    "Expected result: false. Look for a missing ID.",
    "#include <iostream>\n#include <set>\nint main() {\n  std::cout << std::boolalpha << (std::set<int>{2,3,4}.contains(9)) << \"\\n\";\n}"
   ],
   [
    "Collections lab",
    "Read the first element",
    "Expected result: 8. Check for empty input before indexing.",
    "#include <iostream>\n#include <vector>\nint main() {\n  std::cout << std::boolalpha << (std::vector{8,5,1}.front()) << \"\\n\";\n}"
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
   ],
   [
    "Daily workflow",
    "Current branch",
    "An empty result indicates detached HEAD.",
    "git branch --show-current"
   ],
   [
    "Daily workflow",
    "Track upstream",
    "Check which local branches have diverged.",
    "git branch -vv"
   ],
   [
    "Daily workflow",
    "Remote addresses",
    "Confirm fetch and push targets before publishing.",
    "git remote -v"
   ],
   [
    "Daily workflow",
    "Local configuration",
    "Inspect repository-specific option names.",
    "git config --local --list --name-only"
   ],
   [
    "Daily workflow",
    "Config origin",
    "Diagnose line ending differences.",
    "git config --show-origin --get core.autocrlf"
   ],
   [
    "Daily workflow",
    "Repository root",
    "Resolve paths from a subdirectory.",
    "git rev-parse --show-toplevel"
   ],
   [
    "Daily workflow",
    "Short revision",
    "Print an abbreviated build identifier.",
    "git rev-parse --short HEAD"
   ],
   [
    "Daily workflow",
    "Latest tag",
    "Label a build even when no tag matches HEAD exactly.",
    "git describe --tags --always"
   ],
   [
    "Daily workflow",
    "Untracked files",
    "Find new files outside ignore rules.",
    "git ls-files --others --exclude-standard"
   ],
   [
    "Daily workflow",
    "Ignored inventory",
    "Review generated artifacts without staging them.",
    "git status --ignored --short"
   ],
   [
    "Review",
    "Word changes",
    "Highlight edits within a line of prose.",
    "git diff --word-diff"
   ],
   [
    "Review",
    "Whitespace issues",
    "Find newly introduced trailing spaces.",
    "git diff --check"
   ],
   [
    "Review",
    "Renames",
    "Detect moves in the next commit.",
    "git diff --cached --find-renames --summary"
   ],
   [
    "Review",
    "Changed paths",
    "Review additions and deletions at a glance.",
    "git diff --name-status main...HEAD"
   ],
   [
    "Review",
    "Patch size",
    "Summarize the size of a branch.",
    "git diff --shortstat main...HEAD"
   ],
   [
    "Review",
    "Single file patch",
    "Include both staged and unstaged changes to the file.",
    "git diff HEAD -- README.md"
   ],
   [
    "Review",
    "Function context",
    "Show the surrounding function where Git recognizes it.",
    "git diff -W -- src/app.js"
   ],
   [
    "Review",
    "Staged words",
    "Inspect exact wording ready to commit.",
    "git diff --cached --word-diff=color"
   ],
   [
    "Review",
    "Moved blocks",
    "Distinguish moved code from new code.",
    "git diff --color-moved"
   ],
   [
    "Review",
    "File modes",
    "Check whether scripts have executable mode recorded.",
    "git ls-files --stage -- scripts/"
   ],
   [
    "History tools",
    "Recent activity",
    "Find recent commits irrespective of author.",
    "git log --since=\"7 days ago\" --oneline"
   ],
   [
    "History tools",
    "Author history",
    "Filter by author name.",
    "git log --author=\"Ada\" --oneline"
   ],
   [
    "History tools",
    "Message search",
    "Search commit messages case insensitively.",
    "git log --grep=\"fix\" -i --oneline"
   ],
   [
    "History tools",
    "Merge history",
    "Find integrations on a branch.",
    "git log --merges --oneline"
   ],
   [
    "History tools",
    "Mainline changes",
    "Follow the main branch through merges.",
    "git log --first-parent --oneline"
   ],
   [
    "History tools",
    "Line attribution",
    "Inspect a specific range of lines.",
    "git blame -L 10,25 -- README.md"
   ],
   [
    "History tools",
    "Line history",
    "Follow changes to a paragraph over time.",
    "git log -L 5,10:README.md"
   ],
   [
    "History tools",
    "Deleted files",
    "Find the commit that removed a file.",
    "git log --diff-filter=D --summary"
   ],
   [
    "History tools",
    "Contributor counts",
    "Aggregate contributions by author.",
    "git shortlog -sn HEAD"
   ],
   [
    "History tools",
    "Patch search",
    "Find diffs with matching added or removed lines.",
    "git log -G 'timeout.*=' --oneline"
   ],
   [
    "History tools",
    "Release notes",
    "Create a compact list with author names.",
    "git log --pretty=format:'%h %s (%an)' -10"
   ],
   [
    "History tools",
    "Newest branch",
    "Order local branches by most recent tip.",
    "git branch --sort=-committerdate"
   ],
   [
    "History tools",
    "History paths",
    "Check which files the last three commits touched.",
    "git log --stat -3"
   ],
   [
    "History tools",
    "Tag chronology",
    "Find tags in descending creation order.",
    "git tag --sort=-creatordate"
   ],
   [
    "Integration",
    "Find divergence",
    "Identify a common ancestor.",
    "git merge-base main HEAD"
   ],
   [
    "Integration",
    "Ahead and behind",
    "Count commits unique to each side.",
    "git rev-list --left-right --count main...HEAD"
   ],
   [
    "Integration",
    "Already merged",
    "Review local work already reachable from main.",
    "git branch --merged main"
   ],
   [
    "Integration",
    "Unmerged work",
    "Find branches containing independent changes.",
    "git branch --no-merged main"
   ],
   [
    "Integration",
    "Patch equivalence",
    "Detect patches already applied upstream under different IDs.",
    "git cherry -v main"
   ],
   [
    "Integration",
    "Contains commit",
    "Find local and remote tracking branches containing this revision.",
    "git branch -a --contains HEAD"
   ],
   [
    "Integration",
    "Preview push",
    "Inspect the proposed remote update.",
    "git push --dry-run origin HEAD"
   ],
   [
    "Integration",
    "Preview fetch",
    "Check which references would change.",
    "git fetch --dry-run origin"
   ],
   [
    "Integration",
    "Remote branches",
    "Inspect branch IDs without updating local references.",
    "git ls-remote --heads origin"
   ],
   [
    "Integration",
    "Remote default",
    "Review the upstream default branch and tracking setup.",
    "git remote show origin"
   ],
   [
    "Recovery",
    "Stash details",
    "Review saved working changes before applying.",
    "git stash show -p 'stash@{0}'"
   ],
   [
    "Recovery",
    "Conflict paths",
    "List unresolved merge paths.",
    "git diff --name-only --diff-filter=U"
   ],
   [
    "Recovery",
    "Index conflicts",
    "Inspect the base and both sides of conflicted paths.",
    "git ls-files -u"
   ],
   [
    "Recovery",
    "Ours preview",
    "Read stage two during a normal merge.",
    "git show :2:README.md"
   ],
   [
    "Recovery",
    "Theirs preview",
    "Read stage three during a normal merge.",
    "git show :3:README.md"
   ],
   [
    "Recovery",
    "Undo staging hunk",
    "Unstage only selected edits without modifying the working copy.",
    "git restore --staged -p -- README.md"
   ],
   [
    "Recovery",
    "Rebase checkpoint",
    "Read the commit being replayed during a stopped rebase.",
    "git rebase --show-current-patch"
   ],
   [
    "Recovery",
    "Previous tip",
    "Review the previous tip saved by certain history-changing operations.",
    "git show --stat ORIG_HEAD"
   ],
   [
    "Recovery",
    "Worktree state",
    "Find where a branch is already checked out.",
    "git worktree list --porcelain"
   ],
   [
    "Recovery",
    "Object health",
    "Verify local repository object connectivity.",
    "git fsck --full"
   ],
   [
    "Packaging",
    "Create annotated tag",
    "Mark the current commit locally.",
    "git tag -a v2.0.0 -m \"Release 2.0\""
   ],
   [
    "Packaging",
    "Inspect release",
    "Read the release annotation and commit metadata.",
    "git show --no-patch v2.0.0"
   ],
   [
    "Packaging",
    "Source archive",
    "Export tracked content to a new archive file.",
    "git archive --format=zip --output=release.zip HEAD"
   ],
   [
    "Packaging",
    "Patch series",
    "Write individual commit patches to a directory.",
    "git format-patch -o patches main..HEAD"
   ],
   [
    "Packaging",
    "Check incoming patch",
    "Test applicability before editing files.",
    "git apply --check change.patch"
   ],
   [
    "Packaging",
    "List submodules",
    "Check nested dependency revisions.",
    "git submodule status --recursive"
   ],
   [
    "Packaging",
    "Object footprint",
    "Inspect local pack size and loose object counts.",
    "git count-objects -vH"
   ],
   [
    "Packaging",
    "Large paths",
    "List object sizes for the current snapshot.",
    "git ls-tree -r -l HEAD"
   ],
   [
    "Packaging",
    "Portable backup",
    "Save referenced history to a new file without uncommitted changes.",
    "git bundle create backup.bundle --all"
   ],
   [
    "Packaging",
    "Verify bundle",
    "Check whether the archive prerequisites are present.",
    "git bundle verify backup.bundle"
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
   ],
   [
    "Text operations",
    "Count label characters",
    "Expected result: 8. Spaces count too.",
    "SELECT length('Tea time') AS result;"
   ],
   [
    "Text operations",
    "Extract a prefix",
    "Expected result: \"Tea\". Keep the first three letters.",
    "SELECT left('Tea time',3) AS result;"
   ],
   [
    "Text operations",
    "Read a suffix",
    "Expected result: \"time\". Take four characters from the right.",
    "SELECT right('Tea time',4) AS result;"
   ],
   [
    "Text operations",
    "Pick a middle character",
    "Expected result: \"e\". PostgreSQL counts positions from one.",
    "SELECT substr('Tea time',2,1) AS result;"
   ],
   [
    "Text operations",
    "Uppercase a code",
    "Expected result: \"TEA\". For locale-sensitive identifiers choose an explicit locale.",
    "SELECT upper('tea') AS result;"
   ],
   [
    "Text operations",
    "Lowercase a tag",
    "Expected result: \"tea\". Normalize case before grouping tags.",
    "SELECT lower('Tea') AS result;"
   ],
   [
    "Text operations",
    "Strip padding",
    "Expected result: \"tea\". Preserve internal spaces.",
    "SELECT trim(' tea ') AS result;"
   ],
   [
    "Text operations",
    "Replace a token",
    "Expected result: \"Bed time\". Replace the leading word without changing the suffix.",
    "SELECT replace('Tea time','Tea','Bed') AS result;"
   ],
   [
    "Text operations",
    "Find a separator",
    "Expected result: 3. Normalize the result to a zero-based offset.",
    "SELECT position(' ' in 'Tea time')-1 AS result;"
   ],
   [
    "Text operations",
    "Locate the last match",
    "Expected result: 7. The final e occurs at index seven.",
    "SELECT length('Tea time')-strpos(reverse('Tea time'),'e') AS result;"
   ],
   [
    "Text operations",
    "Repeat a separator",
    "Expected result: \"----\". Build a short divider without a loop.",
    "SELECT repeat('-',4) AS result;"
   ],
   [
    "Text operations",
    "Pad an invoice ID",
    "Expected result: \"007\". Keep identifiers as text to preserve leading zeros.",
    "SELECT lpad('7',3,'0') AS result;"
   ],
   [
    "Text operations",
    "Build a filename",
    "Expected result: \"tea.csv\". Join a stem with its extension.",
    "SELECT concat('tea','.csv') AS result;"
   ],
   [
    "Text operations",
    "Interpolate a ticket number",
    "Expected result: \"ID-42\". Convert an integer to display text.",
    "SELECT 'ID-' || 42 AS result;"
   ],
   [
    "Text operations",
    "Read an ASCII code",
    "Expected result: 65. Capital A maps to decimal 65.",
    "SELECT ascii('A') AS result;"
   ],
   [
    "Text operations",
    "Decode an ASCII code",
    "Expected result: \"B\". Use a valid character value.",
    "SELECT chr(66) AS result;"
   ],
   [
    "Text operations",
    "Parse a signed integer",
    "Expected result: -12. Reject malformed input at a validation boundary.",
    "SELECT '-12'::int AS result;"
   ],
   [
    "Text operations",
    "Parse hexadecimal",
    "Expected result: 255. FF is the maximum unsigned byte.",
    "SELECT x'FF'::int AS result;"
   ],
   [
    "Text operations",
    "Print a hex color channel",
    "Expected result: \"ff\". Use lowercase hex for a CSS component.",
    "SELECT to_hex(255) AS result;"
   ],
   [
    "Text operations",
    "Extract a username",
    "Expected result: \"ada\". Take text before the first delimiter.",
    "SELECT split_part('ada!x','!',1) AS result;"
   ],
   [
    "Number operations",
    "Distance from zero",
    "Expected result: 17. Remove the sign of a difference.",
    "SELECT abs(-17) AS result;"
   ],
   [
    "Number operations",
    "Cap a batch size",
    "Expected result: 100. Prevent a request from exceeding 100.",
    "SELECT least(240,100) AS result;"
   ],
   [
    "Number operations",
    "Enforce a lower bound",
    "Expected result: 0. A stock count cannot fall below zero.",
    "SELECT greatest(-5,0) AS result;"
   ],
   [
    "Number operations",
    "Clamp a slider",
    "Expected result: 10. Restrict to the closed interval 0 through 10.",
    "SELECT greatest(0,least(12,10)) AS result;"
   ],
   [
    "Number operations",
    "Count pages",
    "Expected result: 4. A partial page still needs a slot.",
    "SELECT ceil(31.0/10) AS result;"
   ],
   [
    "Number operations",
    "Floor negative coordinates",
    "Expected result: -3. Floor moves toward negative infinity.",
    "SELECT floor(-2.2) AS result;"
   ],
   [
    "Number operations",
    "Truncate toward zero",
    "Expected result: -2. Drop fractional digits without rounding.",
    "SELECT trunc(-2.9) AS result;"
   ],
   [
    "Number operations",
    "Round a reading",
    "Expected result: 4. Halfway rounding policies differ across languages.",
    "SELECT round(3.8) AS result;"
   ],
   [
    "Number operations",
    "Square root",
    "Expected result: 9. Use a nonnegative area to find a square edge.",
    "SELECT sqrt(81) AS result;"
   ],
   [
    "Number operations",
    "Exponential growth",
    "Expected result: 64. Double a quantity over six periods.",
    "SELECT power(2,6) AS result;"
   ],
   [
    "Number operations",
    "Decimal order",
    "Expected result: 3. Count powers of ten in a positive input.",
    "SELECT log(1000::numeric) AS result;"
   ],
   [
    "Number operations",
    "Find a bucket",
    "Expected result: 2. Modulo maps a positive ID into five partitions.",
    "SELECT mod(37,5) AS result;"
   ],
   [
    "Number operations",
    "Normalize a negative index",
    "Expected result: 6. Wrap backward into a seven-day cycle.",
    "SELECT mod(mod(-1,7)+7,7) AS result;"
   ],
   [
    "Number operations",
    "Compute a midpoint",
    "Expected result: 15. Divide the difference before adding the lower bound.",
    "SELECT 10+(20-10)/2 AS result;"
   ],
   [
    "Number operations",
    "Convert Celsius",
    "Expected result: 77. Use floating division for fractional temperatures.",
    "SELECT 25*1.8+32 AS result;"
   ],
   [
    "Number operations",
    "Calculate a discount",
    "Expected result: 850. Work in cents and define rounding for fractional cents.",
    "SELECT 1000*85/100 AS result;"
   ],
   [
    "Number operations",
    "Set a permission bit",
    "Expected result: 5. Bitwise OR keeps existing flags.",
    "SELECT 4|1 AS result;"
   ],
   [
    "Number operations",
    "Mask low bits",
    "Expected result: 11. Keep only the last four bits.",
    "SELECT 171 & 15 AS result;"
   ],
   [
    "Number operations",
    "Shift a bit left",
    "Expected result: 32. Create a mask at zero-based bit five.",
    "SELECT 1<<5 AS result;"
   ],
   [
    "Number operations",
    "Extract a high byte",
    "Expected result: 18. Discard eight low bits from a positive 16-bit value.",
    "SELECT 4660>>8 AS result;"
   ],
   [
    "Data checks",
    "Match a prefix",
    "Expected result: true. Use a case-sensitive comparison.",
    "SELECT starts_with('Tea time','Tea') AS result;"
   ],
   [
    "Data checks",
    "Match an extension",
    "Expected result: true. Validate the suffix separately from the file contents.",
    "SELECT right('data.csv',4)='.csv' AS result;"
   ],
   [
    "Data checks",
    "Contains a phrase",
    "Expected result: true. Search for a literal substring.",
    "SELECT strpos('Tea time','time')>0 AS result;"
   ],
   [
    "Data checks",
    "Reject blank fields",
    "Expected result: false. Whitespace alone does not supply a name.",
    "SELECT trim('  ')<>'' AS result;"
   ],
   [
    "Data checks",
    "Exact string equality",
    "Expected result: false. Case differences matter here.",
    "SELECT 'Yes'='yes' AS result;"
   ],
   [
    "Data checks",
    "Compare normalized labels",
    "Expected result: true. Ignore ASCII case for this tag.",
    "SELECT lower('RED')='red' AS result;"
   ],
   [
    "Data checks",
    "Check even parity",
    "Expected result: true. An even number has remainder zero.",
    "SELECT 42%2=0 AS result;"
   ],
   [
    "Data checks",
    "Bound a port",
    "Expected result: true. Both endpoints are valid.",
    "SELECT 443 BETWEEN 1 AND 65535 AS result;"
   ],
   [
    "Data checks",
    "Half-open interval",
    "Expected result: false. Exclude the first minute of the next window.",
    "SELECT 60>=0 AND 60<60 AS result;"
   ],
   [
    "Data checks",
    "Weekend rule",
    "Expected result: true. Number weekdays from Monday as one.",
    "SELECT 7 IN (6,7) AS result;"
   ],
   [
    "Data checks",
    "Test a feature flag",
    "Expected result: false. Check for a nonzero masked result.",
    "SELECT (5&2)<>0 AS result;"
   ],
   [
    "Data checks",
    "Power of two",
    "Expected result: true. A positive power of two has exactly one set bit.",
    "SELECT 16>0 AND (16&15)=0 AS result;"
   ],
   [
    "Data checks",
    "Tolerance check",
    "Expected result: true. Allow a small absolute error near the expected value.",
    "SELECT abs(.1+.2-.3)<1e-8 AS result;"
   ],
   [
    "Data checks",
    "Check leap year",
    "Expected result: true. Century years need the additional 400-year rule.",
    "SELECT extract(day from date '2000-03-01'-1)=29 AS result;"
   ],
   [
    "Collections lab",
    "Count items",
    "Expected result: 4. Duplicate values still contribute to length.",
    "SELECT cardinality(ARRAY[2,3,3,4]) AS result;"
   ],
   [
    "Collections lab",
    "Count unique IDs",
    "Expected result: 3. Collapse duplicates before counting.",
    "SELECT (SELECT count(distinct v) FROM unnest(ARRAY[2,3,3,4]) a(v)) AS result;"
   ],
   [
    "Collections lab",
    "Add a series",
    "Expected result: 10. Start the accumulator at zero.",
    "SELECT (SELECT sum(x) FROM unnest(ARRAY[2,3,5]) t(x)) AS result;"
   ],
   [
    "Collections lab",
    "Count matching values",
    "Expected result: 2. Count occurrences rather than distinct keys.",
    "SELECT cardinality(array_positions(ARRAY[2,3,3,4],3)) AS result;"
   ],
   [
    "Collections lab",
    "Check membership",
    "Expected result: false. Look for a missing ID.",
    "SELECT 9=ANY(ARRAY[2,3,4]) AS result;"
   ],
   [
    "Collections lab",
    "Read the first element",
    "Expected result: 8. Check for empty input before indexing.",
    "SELECT (ARRAY[8,5,1])[1] AS result;"
   ],
   [
    "PostgreSQL",
    "JSON fields",
    "Extract text from a JSONB record",
    "SELECT '{\"id\":7}'::jsonb ->> 'id';"
   ],
   [
    "PostgreSQL",
    "Generate dates",
    "Build a daily reporting calendar",
    "SELECT generate_series(date '2025-01-01',date '2025-01-07',interval '1 day');"
   ],
   [
    "PostgreSQL",
    "Median value",
    "Interpolate between the middle observations",
    "SELECT percentile_cont(0.5) WITHIN GROUP (ORDER BY total) FROM orders;"
   ],
   [
    "PostgreSQL",
    "Rollup totals",
    "Produce subtotals and a grand total",
    "SELECT status,sum(total) FROM orders GROUP BY ROLLUP(status);"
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
   ],
   [
    "Text operations",
    "Count label characters",
    "Expected result: 8. Spaces count too.",
    "const result: number = \"Tea time\".length;\nconsole.log(result);"
   ],
   [
    "Text operations",
    "Extract a prefix",
    "Expected result: \"Tea\". Keep the first three letters.",
    "const result: string = \"Tea time\".slice(0,3);\nconsole.log(result);"
   ],
   [
    "Text operations",
    "Read a suffix",
    "Expected result: \"time\". Take four characters from the right.",
    "const result: string = \"Tea time\".slice(-4);\nconsole.log(result);"
   ],
   [
    "Text operations",
    "Pick a middle character",
    "Expected result: \"e\". PostgreSQL counts positions from one.",
    "const result: string = \"Tea time\"[1];\nconsole.log(result);"
   ],
   [
    "Text operations",
    "Uppercase a code",
    "Expected result: \"TEA\". For locale-sensitive identifiers choose an explicit locale.",
    "const result: string = \"tea\".toUpperCase();\nconsole.log(result);"
   ],
   [
    "Text operations",
    "Lowercase a tag",
    "Expected result: \"tea\". Normalize case before grouping tags.",
    "const result: string = \"Tea\".toLowerCase();\nconsole.log(result);"
   ],
   [
    "Text operations",
    "Strip padding",
    "Expected result: \"tea\". Preserve internal spaces.",
    "const result: string = \" tea \".trim();\nconsole.log(result);"
   ],
   [
    "Text operations",
    "Replace a token",
    "Expected result: \"Bed time\". Replace the leading word without changing the suffix.",
    "const result: string = \"Tea time\".replace(\"Tea\",\"Bed\");\nconsole.log(result);"
   ],
   [
    "Text operations",
    "Find a separator",
    "Expected result: 3. Normalize the result to a zero-based offset.",
    "const result: number = \"Tea time\".indexOf(\" \");\nconsole.log(result);"
   ],
   [
    "Text operations",
    "Locate the last match",
    "Expected result: 7. The final e occurs at index seven.",
    "const result: number = \"Tea time\".lastIndexOf(\"e\");\nconsole.log(result);"
   ],
   [
    "Text operations",
    "Repeat a separator",
    "Expected result: \"----\". Build a short divider without a loop.",
    "const result: string = \"-\".repeat(4);\nconsole.log(result);"
   ],
   [
    "Text operations",
    "Pad an invoice ID",
    "Expected result: \"007\". Keep identifiers as text to preserve leading zeros.",
    "const result: string = String(7).padStart(3,\"0\");\nconsole.log(result);"
   ],
   [
    "Text operations",
    "Build a filename",
    "Expected result: \"tea.csv\". Join a stem with its extension.",
    "const result: string = \"tea\"+\".csv\";\nconsole.log(result);"
   ],
   [
    "Text operations",
    "Interpolate a ticket number",
    "Expected result: \"ID-42\". Convert an integer to display text.",
    "const result: string = \"ID-\"+42;\nconsole.log(result);"
   ],
   [
    "Text operations",
    "Read an ASCII code",
    "Expected result: 65. Capital A maps to decimal 65.",
    "const result: number = \"A\".charCodeAt(0);\nconsole.log(result);"
   ],
   [
    "Text operations",
    "Decode an ASCII code",
    "Expected result: \"B\". Use a valid character value.",
    "const result: string = String.fromCharCode(66);\nconsole.log(result);"
   ],
   [
    "Text operations",
    "Parse a signed integer",
    "Expected result: -12. Reject malformed input at a validation boundary.",
    "const result: number = Number(\"-12\");\nconsole.log(result);"
   ],
   [
    "Text operations",
    "Parse hexadecimal",
    "Expected result: 255. FF is the maximum unsigned byte.",
    "const result: number = parseInt(\"FF\",16);\nconsole.log(result);"
   ],
   [
    "Text operations",
    "Print a hex color channel",
    "Expected result: \"ff\". Use lowercase hex for a CSS component.",
    "const result: string = (255).toString(16);\nconsole.log(result);"
   ],
   [
    "Text operations",
    "Extract a username",
    "Expected result: \"ada\". Take text before the first delimiter.",
    "const result: string = \"ada!x\".split(\"!\")[0];\nconsole.log(result);"
   ],
   [
    "Number operations",
    "Distance from zero",
    "Expected result: 17. Remove the sign of a difference.",
    "const result: number = Math.abs(-17);\nconsole.log(result);"
   ],
   [
    "Number operations",
    "Cap a batch size",
    "Expected result: 100. Prevent a request from exceeding 100.",
    "const result: number = Math.min(240,100);\nconsole.log(result);"
   ],
   [
    "Number operations",
    "Enforce a lower bound",
    "Expected result: 0. A stock count cannot fall below zero.",
    "const result: number = Math.max(-5,0);\nconsole.log(result);"
   ],
   [
    "Number operations",
    "Clamp a slider",
    "Expected result: 10. Restrict to the closed interval 0 through 10.",
    "const result: number = Math.max(0,Math.min(12,10));\nconsole.log(result);"
   ],
   [
    "Number operations",
    "Count pages",
    "Expected result: 4. A partial page still needs a slot.",
    "const result: number = Math.ceil(31/10);\nconsole.log(result);"
   ],
   [
    "Number operations",
    "Floor negative coordinates",
    "Expected result: -3. Floor moves toward negative infinity.",
    "const result: number = Math.floor(-2.2);\nconsole.log(result);"
   ],
   [
    "Number operations",
    "Truncate toward zero",
    "Expected result: -2. Drop fractional digits without rounding.",
    "const result: number = Math.trunc(-2.9);\nconsole.log(result);"
   ],
   [
    "Number operations",
    "Round a reading",
    "Expected result: 4. Halfway rounding policies differ across languages.",
    "const result: number = Math.round(3.8);\nconsole.log(result);"
   ],
   [
    "Number operations",
    "Square root",
    "Expected result: 9. Use a nonnegative area to find a square edge.",
    "const result: number = Math.sqrt(81);\nconsole.log(result);"
   ],
   [
    "Number operations",
    "Exponential growth",
    "Expected result: 64. Double a quantity over six periods.",
    "const result: number = 2**6;\nconsole.log(result);"
   ],
   [
    "Number operations",
    "Decimal order",
    "Expected result: 3. Count powers of ten in a positive input.",
    "const result: number = Math.log10(1000);\nconsole.log(result);"
   ],
   [
    "Number operations",
    "Find a bucket",
    "Expected result: 2. Modulo maps a positive ID into five partitions.",
    "const result: number = 37%5;\nconsole.log(result);"
   ],
   [
    "Number operations",
    "Normalize a negative index",
    "Expected result: 6. Wrap backward into a seven-day cycle.",
    "const result: number = ((-1%7)+7)%7;\nconsole.log(result);"
   ],
   [
    "Number operations",
    "Compute a midpoint",
    "Expected result: 15. Divide the difference before adding the lower bound.",
    "const result: number = 10+(20-10)/2;\nconsole.log(result);"
   ],
   [
    "Number operations",
    "Convert Celsius",
    "Expected result: 77. Use floating division for fractional temperatures.",
    "const result: number = 25*1.8+32;\nconsole.log(result);"
   ],
   [
    "Number operations",
    "Calculate a discount",
    "Expected result: 850. Work in cents and define rounding for fractional cents.",
    "const result: number = 1000*85/100;\nconsole.log(result);"
   ],
   [
    "Number operations",
    "Set a permission bit",
    "Expected result: 5. Bitwise OR keeps existing flags.",
    "const result: number = 4|1;\nconsole.log(result);"
   ],
   [
    "Number operations",
    "Mask low bits",
    "Expected result: 11. Keep only the last four bits.",
    "const result: number = 171 & 15;\nconsole.log(result);"
   ],
   [
    "Number operations",
    "Shift a bit left",
    "Expected result: 32. Create a mask at zero-based bit five.",
    "const result: number = 1<<5;\nconsole.log(result);"
   ],
   [
    "Number operations",
    "Extract a high byte",
    "Expected result: 18. Discard eight low bits from a positive 16-bit value.",
    "const result: number = 4660>>8;\nconsole.log(result);"
   ],
   [
    "Data checks",
    "Match a prefix",
    "Expected result: true. Use a case-sensitive comparison.",
    "const result: boolean = \"Tea time\".startsWith(\"Tea\");\nconsole.log(result);"
   ],
   [
    "Data checks",
    "Match an extension",
    "Expected result: true. Validate the suffix separately from the file contents.",
    "const result: boolean = \"data.csv\".endsWith(\".csv\");\nconsole.log(result);"
   ],
   [
    "Data checks",
    "Contains a phrase",
    "Expected result: true. Search for a literal substring.",
    "const result: boolean = \"Tea time\".includes(\"time\");\nconsole.log(result);"
   ],
   [
    "Data checks",
    "Reject blank fields",
    "Expected result: false. Whitespace alone does not supply a name.",
    "const result: boolean = Boolean(\"  \".trim());\nconsole.log(result);"
   ],
   [
    "Data checks",
    "Exact string equality",
    "Expected result: false. Case differences matter here.",
    "const result: boolean = String(\"Yes\") === \"yes\";\nconsole.log(result);"
   ],
   [
    "Data checks",
    "Compare normalized labels",
    "Expected result: true. Ignore ASCII case for this tag.",
    "const result: boolean = \"RED\".toLowerCase()===\"red\";\nconsole.log(result);"
   ],
   [
    "Data checks",
    "Check even parity",
    "Expected result: true. An even number has remainder zero.",
    "const result: boolean = 42%2===0;\nconsole.log(result);"
   ],
   [
    "Data checks",
    "Bound a port",
    "Expected result: true. Both endpoints are valid.",
    "const result: boolean = 443>=1 && 443<=65535;\nconsole.log(result);"
   ],
   [
    "Data checks",
    "Half-open interval",
    "Expected result: false. Exclude the first minute of the next window.",
    "const result: boolean = 0<=60 && 60<60;\nconsole.log(result);"
   ],
   [
    "Data checks",
    "Weekend rule",
    "Expected result: true. Number weekdays from Monday as one.",
    "const result: boolean = [6,7].includes(7);\nconsole.log(result);"
   ],
   [
    "Data checks",
    "Test a feature flag",
    "Expected result: false. Check for a nonzero masked result.",
    "const result: boolean = (5&2)!==0;\nconsole.log(result);"
   ],
   [
    "Data checks",
    "Power of two",
    "Expected result: true. A positive power of two has exactly one set bit.",
    "const result: boolean = 16>0 && (16&15)===0;\nconsole.log(result);"
   ],
   [
    "Data checks",
    "Tolerance check",
    "Expected result: true. Allow a small absolute error near the expected value.",
    "const result: boolean = Math.abs(.1+.2-.3)<1e-8;\nconsole.log(result);"
   ],
   [
    "Data checks",
    "Check leap year",
    "Expected result: true. Century years need the additional 400-year rule.",
    "const result: boolean = new Date(Date.UTC(2000,1,29)).getUTCMonth()===1;\nconsole.log(result);"
   ],
   [
    "Collections lab",
    "Count items",
    "Expected result: 4. Duplicate values still contribute to length.",
    "const result: number = [2,3,3,4].length;\nconsole.log(result);"
   ],
   [
    "Collections lab",
    "Count unique IDs",
    "Expected result: 3. Collapse duplicates before counting.",
    "const result: number = new Set([2,3,3,4]).size;\nconsole.log(result);"
   ],
   [
    "Collections lab",
    "Add a series",
    "Expected result: 10. Start the accumulator at zero.",
    "const result: number = [2,3,5].reduce((a,b)=>a+b,0);\nconsole.log(result);"
   ],
   [
    "Collections lab",
    "Count matching values",
    "Expected result: 2. Count occurrences rather than distinct keys.",
    "const result: number = [2,3,3,4].filter(x=>x===3).length;\nconsole.log(result);"
   ],
   [
    "Collections lab",
    "Check membership",
    "Expected result: false. Look for a missing ID.",
    "const result: boolean = [2,3,4].includes(9);\nconsole.log(result);"
   ],
   [
    "Collections lab",
    "Read the first element",
    "Expected result: 8. Check for empty input before indexing.",
    "const result: number = [8,5,1][0];\nconsole.log(result);"
   ],
   [
    "Type patterns",
    "Pick a return value",
    "Keep a derived object type in sync with its factory",
    "const make=()=>({id:1}); type Item=ReturnType<typeof make>;"
   ],
   [
    "Type patterns",
    "Parameter tuple",
    "Reuse the parameter list for a wrapper",
    "type Args=Parameters<(x:string,n:number)=>void>;"
   ],
   [
    "Type patterns",
    "Required fields",
    "Remove optional markers from every property",
    "type Ready=Required<{port?:number}>;"
   ],
   [
    "Type patterns",
    "Exclude a literal",
    "Remove one member of a union",
    "type Active=Exclude<\"open\"|\"closed\"|\"draft\",\"draft\">;"
   ],
   [
    "Type patterns",
    "Extract a variant",
    "Keep the union members that match a shape",
    "type Success=Extract<{ok:true;value:number}|{ok:false},{ok:true}>;"
   ],
   [
    "Type patterns",
    "Non-null payload",
    "Eliminate undefined and null from a type after runtime validation",
    "type Name=NonNullable<string|null|undefined>;"
   ],
   [
    "Type patterns",
    "Validate a map",
    "Use satisfies to preserve inference while checking values",
    "const palette={ink:\"#111\"} satisfies Record<string,string>;"
   ],
   [
    "Type patterns",
    "Assertion function",
    "Throw on invalid input and narrow the remaining code path",
    "function assertText(x:unknown):asserts x is string {if(typeof x!==\"string\") throw Error(\"Expected text\")}"
   ],
   [
    "Type patterns",
    "Index signature",
    "Describe a dictionary with optional entries",
    "interface CacheMap { [key:string]:number|undefined }"
   ],
   [
    "Type patterns",
    "Branded identifier",
    "Prevent accidental interchange of IDs in typed code",
    "type OrderId=number & {readonly __brand:\"order\"};"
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
   ],
   [
    "Contexts",
    "Current context",
    "Identify the target daemon.",
    "docker context show"
   ],
   [
    "Contexts",
    "List contexts",
    "Compare local and remote endpoints.",
    "docker context ls"
   ],
   [
    "Contexts",
    "Daemon summary",
    "Check which platform runs workloads.",
    "docker info --format '{{.OperatingSystem}} {{.Architecture}}'"
   ],
   [
    "Contexts",
    "Engine health",
    "Monitor container lifecycle events until Ctrl+C.",
    "docker system events --since 10m --filter type=container"
   ],
   [
    "Contexts",
    "Compose build",
    "Check the installed Compose implementation.",
    "docker compose version"
   ],
   [
    "Contexts",
    "Buildx version",
    "Verify the extended builder plugin.",
    "docker buildx version"
   ],
   [
    "Contexts",
    "Builder inventory",
    "Review available drivers and architectures.",
    "docker buildx ls"
   ],
   [
    "Contexts",
    "Active builder",
    "Review the selected build environment.",
    "docker buildx inspect"
   ],
   [
    "Contexts",
    "Cache usage",
    "Check which layers consume build storage.",
    "docker buildx du"
   ],
   [
    "Contexts",
    "Registry manifest",
    "Review published configuration descriptors.",
    "docker manifest inspect nginx:alpine"
   ],
   [
    "Container inspection",
    "Running processes",
    "Inspect the main process and workers.",
    "docker top web"
   ],
   [
    "Container inspection",
    "Writable changes",
    "Find paths modified after startup.",
    "docker diff web"
   ],
   [
    "Container inspection",
    "Layer size",
    "Compare writable data with image size.",
    "docker ps -s"
   ],
   [
    "Container inspection",
    "Stopped status",
    "Find finished batch jobs and failed starts.",
    "docker ps -a --filter status=exited"
   ],
   [
    "Container inspection",
    "Unhealthy workloads",
    "Limit the list to failing health checks.",
    "docker ps --filter health=unhealthy"
   ],
   [
    "Container inspection",
    "Health history",
    "Read recent probe results.",
    "docker inspect -f '{{json .State.Health}}' web"
   ],
   [
    "Container inspection",
    "Restart attempts",
    "Identify repeated restarts.",
    "docker inspect -f '{{.RestartCount}}' web"
   ],
   [
    "Container inspection",
    "Entrypoint",
    "Review the executed program and arguments.",
    "docker inspect -f '{{.Path}} {{json .Args}}' web"
   ],
   [
    "Container inspection",
    "Image identity",
    "Identify the exact image used to create a container.",
    "docker inspect -f '{{.Image}}' web"
   ],
   [
    "Container inspection",
    "Start timestamp",
    "Compare restart timing with deployment logs.",
    "docker inspect -f '{{.State.StartedAt}}' web"
   ],
   [
    "Container inspection",
    "Timestamped logs",
    "Correlate log events across services.",
    "docker logs --timestamps --since 15m web"
   ],
   [
    "Container inspection",
    "Copy artifact",
    "Save a local copy for review.",
    "docker cp web:/etc/nginx/nginx.conf ./nginx-copy.conf"
   ],
   [
    "Container inspection",
    "Validate Nginx",
    "Check the running server configuration syntax.",
    "docker exec web nginx -t"
   ],
   [
    "Container inspection",
    "Process user",
    "Verify the default execution identity.",
    "docker exec web id"
   ],
   [
    "Container inspection",
    "Wait for exit",
    "Print the exit code when the named job finishes.",
    "docker wait batch"
   ],
   [
    "Build recipes",
    "Build from alternate file",
    "Choose a development recipe explicitly.",
    "docker build -f Dockerfile.dev -t app:dev ."
   ],
   [
    "Build recipes",
    "Target a stage",
    "Stop after a named intermediate stage.",
    "docker build --target build -t app:builder ."
   ],
   [
    "Build recipes",
    "Refresh base",
    "Check for updated parent images.",
    "docker build --pull -t app:fresh ."
   ],
   [
    "Build recipes",
    "Bypass cache",
    "Rebuild instructions without reusing layers.",
    "docker build --no-cache -t app:clean ."
   ],
   [
    "Build recipes",
    "Verbose output",
    "Expose plain build logs for CI.",
    "docker build --progress=plain ."
   ],
   [
    "Build recipes",
    "Pass build arguments",
    "Use non-sensitive values declared with ARG.",
    "docker build --build-arg MODE=release ."
   ],
   [
    "Build recipes",
    "Add metadata",
    "Attach a searchable project label.",
    "docker build --label project=demo -t demo:local ."
   ],
   [
    "Build recipes",
    "Capture image ID",
    "Record the result in a local file.",
    "docker build --iidfile image-id.txt ."
   ],
   [
    "Build recipes",
    "Platform build",
    "Load a single-platform image into the local store.",
    "docker buildx build --platform linux/amd64 --load -t app:amd64 ."
   ],
   [
    "Build recipes",
    "Export artifacts",
    "Write build outputs to a fresh directory.",
    "docker buildx build --output type=local,dest=dist-out ."
   ],
   [
    "Image management",
    "Repository tags",
    "Compare immutable distribution digests.",
    "docker image ls --digests"
   ],
   [
    "Image management",
    "Untagged layers",
    "Review images with no current tag.",
    "docker image ls --filter dangling=true"
   ],
   [
    "Image management",
    "Search labels",
    "Find images built with a project label.",
    "docker image ls --filter label=project=demo"
   ],
   [
    "Image management",
    "Layer history",
    "Check the contribution of each instruction to image size.",
    "docker image history nginx:alpine"
   ],
   [
    "Image management",
    "Default command",
    "Read the configured startup arguments.",
    "docker image inspect -f '{{json .Config.Cmd}}' nginx:alpine"
   ],
   [
    "Image management",
    "Declared ports",
    "Review image metadata before mapping host ports.",
    "docker image inspect -f '{{json .Config.ExposedPorts}}' nginx:alpine"
   ],
   [
    "Image management",
    "Local tag",
    "Create an additional name for the same image.",
    "docker tag nginx:alpine local/web:dev"
   ],
   [
    "Image management",
    "Offline export",
    "Bundle the image and layers for offline transfer.",
    "docker save -o web.tar local/web:dev"
   ],
   [
    "Image management",
    "Offline import",
    "Load a trusted local image archive.",
    "docker load -i web.tar"
   ],
   [
    "Image management",
    "Platform pull",
    "Fetch an architecture-specific image for testing.",
    "docker pull --platform linux/arm64 alpine"
   ],
   [
    "Runtime options",
    "Limit write access",
    "Test a command with a read-only root filesystem.",
    "docker run --rm --read-only alpine pwd"
   ],
   [
    "Runtime options",
    "Temporary workspace",
    "Create an ephemeral memory-backed cache.",
    "docker run --rm --tmpfs /cache:size=16m alpine df -h /cache"
   ],
   [
    "Runtime options",
    "Numeric user",
    "Run a process without root identity.",
    "docker run --rm --user 1000:1000 alpine id"
   ],
   [
    "Runtime options",
    "Isolate network",
    "Test an offline container with loopback only.",
    "docker run --rm --network none alpine ip addr"
   ],
   [
    "Runtime options",
    "Override entrypoint",
    "Run a diagnostic command instead of the startup script.",
    "docker run --rm --entrypoint nginx nginx:alpine -v"
   ],
   [
    "Runtime options",
    "Set work directory",
    "Choose the initial path for a command.",
    "docker run --rm -w /workspace alpine pwd"
   ],
   [
    "Runtime options",
    "Pass a setting",
    "Provide non-sensitive runtime configuration.",
    "docker run --rm -e MODE=test alpine printenv MODE"
   ],
   [
    "Runtime options",
    "Standard input",
    "Pipe host data into a command without an interactive terminal.",
    "docker run --rm -i alpine wc -l < notes.txt"
   ],
   [
    "Runtime options",
    "Limit processes",
    "Constrain the maximum task count.",
    "docker run --rm --pids-limit 64 alpine ps"
   ],
   [
    "Runtime options",
    "Drop capabilities",
    "Test a workload with reduced privileges.",
    "docker run --rm --cap-drop ALL alpine id"
   ],
   [
    "Compose workflows",
    "Service names",
    "Review the effective service list.",
    "docker compose config --services"
   ],
   [
    "Compose workflows",
    "Profiles",
    "Identify optional workload groups.",
    "docker compose config --profiles"
   ],
   [
    "Compose workflows",
    "Image plan",
    "Inspect image references after interpolation.",
    "docker compose config --images"
   ],
   [
    "Compose workflows",
    "Project list",
    "Find running Compose projects.",
    "docker compose ls"
   ],
   [
    "Compose workflows",
    "Service status",
    "Include containers that have already stopped.",
    "docker compose ps -a"
   ],
   [
    "Compose workflows",
    "Compose logs",
    "Review recent output from one service.",
    "docker compose logs --tail 50 site"
   ],
   [
    "Compose workflows",
    "Service shell",
    "Open a shell using a Compose service name.",
    "docker compose exec site sh"
   ],
   [
    "Compose workflows",
    "One-off task",
    "Validate configuration in a fresh service container.",
    "docker compose run --rm --no-deps site nginx -t"
   ],
   [
    "Compose workflows",
    "Inspect processes",
    "List running processes across the project.",
    "docker compose top"
   ],
   [
    "Compose workflows",
    "Copy from service",
    "Collect configuration for comparison.",
    "docker compose cp site:/etc/nginx/nginx.conf ./site.conf"
   ],
   [
    "Persistence",
    "Volume list",
    "Inspect named local storage.",
    "docker volume ls"
   ],
   [
    "Persistence",
    "Volume details",
    "Review driver and mount information.",
    "docker volume inspect reports"
   ],
   [
    "Persistence",
    "Unused volumes",
    "Identify unattached volumes without removing data.",
    "docker volume ls --filter dangling=true"
   ],
   [
    "Persistence",
    "Network list",
    "Review network names and drivers.",
    "docker network ls"
   ],
   [
    "Persistence",
    "Network members",
    "Check which services share an application network.",
    "docker network inspect demo-net --format '{{json .Containers}}'"
   ]
  ]
 },
 "java": {
  "name": "Java",
  "icon": "openjdk",
  "v": "Java 11+ · JShell",
  "url": "dev.java/learn/",
  "desc": "Explore the JDK with JShell. Import java.util.*, java.util.stream.*, java.time.* and java.nio.file.* for the exercises.",
  "cards": [
   [
    "Basics",
    "Hello world",
    "Print a line in JShell",
    "System.out.println(\"Hello\");"
   ],
   [
    "Basics",
    "Local inference",
    "A local variable needs an initializer for var",
    "var price = 19.5;"
   ],
   [
    "Basics",
    "Final variable",
    "Prevent reassignment of a reference",
    "final int limit = 20;"
   ],
   [
    "Basics",
    "Long literal",
    "Use L for values beyond signed int range",
    "long views = 4_000_000_000L;"
   ],
   [
    "Basics",
    "Widening",
    "An int can be assigned to a double",
    "double amount = 25;"
   ],
   [
    "Basics",
    "Conditional label",
    "Choose a message based on inventory",
    "int stock=3; String label=stock>0?\"Available\":\"Sold out\";"
   ],
   [
    "Basics",
    "Classic loop",
    "Skip odd values with continue",
    "for(int i=0;i<6;i++){if(i%2!=0)continue;System.out.println(i);}"
   ],
   [
    "Basics",
    "Enhanced loop",
    "Read each item without an index",
    "for(String city: List.of(\"Pune\",\"Goa\")) System.out.println(city);"
   ],
   [
    "Basics",
    "While loop",
    "Stop when no retries remain",
    "int retries=3; while(retries>0){System.out.println(retries--);}"
   ],
   [
    "Basics",
    "Switch statement",
    "Break prevents falling through to the next case",
    "int status=404; switch(status){case 404:System.out.println(\"Missing\");break;default:System.out.println(status);}"
   ],
   [
    "Text operations",
    "Count label characters",
    "Expected result: 8. Spaces count too.",
    "System.out.println(\"Tea time\".length());"
   ],
   [
    "Text operations",
    "Extract a prefix",
    "Expected result: \"Tea\". Keep the first three letters.",
    "System.out.println(\"Tea time\".substring(0,3));"
   ],
   [
    "Text operations",
    "Read a suffix",
    "Expected result: \"time\". Take four characters from the right.",
    "System.out.println(\"Tea time\".substring(4));"
   ],
   [
    "Text operations",
    "Pick a middle character",
    "Expected result: \"e\". PostgreSQL counts positions from one.",
    "System.out.println(\"Tea time\".charAt(1));"
   ],
   [
    "Text operations",
    "Uppercase a code",
    "Expected result: \"TEA\". For locale-sensitive identifiers choose an explicit locale.",
    "System.out.println(\"tea\".toUpperCase(Locale.ROOT));"
   ],
   [
    "Text operations",
    "Lowercase a tag",
    "Expected result: \"tea\". Normalize case before grouping tags.",
    "System.out.println(\"Tea\".toLowerCase(Locale.ROOT));"
   ],
   [
    "Text operations",
    "Strip padding",
    "Expected result: \"tea\". Preserve internal spaces.",
    "System.out.println(\" tea \".strip());"
   ],
   [
    "Text operations",
    "Replace a token",
    "Expected result: \"Bed time\". Replace the leading word without changing the suffix.",
    "System.out.println(\"Tea time\".replace(\"Tea\",\"Bed\"));"
   ],
   [
    "Text operations",
    "Find a separator",
    "Expected result: 3. Normalize the result to a zero-based offset.",
    "System.out.println(\"Tea time\".indexOf(\" \"));"
   ],
   [
    "Text operations",
    "Locate the last match",
    "Expected result: 7. The final e occurs at index seven.",
    "System.out.println(\"Tea time\".lastIndexOf(\"e\"));"
   ],
   [
    "Text operations",
    "Repeat a separator",
    "Expected result: \"----\". Build a short divider without a loop.",
    "System.out.println(\"-\".repeat(4));"
   ],
   [
    "Text operations",
    "Pad an invoice ID",
    "Expected result: \"007\". Keep identifiers as text to preserve leading zeros.",
    "System.out.println(String.format(Locale.ROOT,\"%03d\",7));"
   ],
   [
    "Text operations",
    "Build a filename",
    "Expected result: \"tea.csv\". Join a stem with its extension.",
    "System.out.println(\"tea\".concat(\".csv\"));"
   ],
   [
    "Text operations",
    "Interpolate a ticket number",
    "Expected result: \"ID-42\". Convert an integer to display text.",
    "System.out.println(\"ID-\"+42);"
   ],
   [
    "Text operations",
    "Read an ASCII code",
    "Expected result: 65. Capital A maps to decimal 65.",
    "System.out.println((int)'A');"
   ],
   [
    "Text operations",
    "Decode an ASCII code",
    "Expected result: \"B\". Use a valid character value.",
    "System.out.println((char)66);"
   ],
   [
    "Text operations",
    "Parse a signed integer",
    "Expected result: -12. Reject malformed input at a validation boundary.",
    "System.out.println(Integer.parseInt(\"-12\"));"
   ],
   [
    "Text operations",
    "Parse hexadecimal",
    "Expected result: 255. FF is the maximum unsigned byte.",
    "System.out.println(Integer.parseInt(\"FF\",16));"
   ],
   [
    "Text operations",
    "Print a hex color channel",
    "Expected result: \"ff\". Use lowercase hex for a CSS component.",
    "System.out.println(Integer.toHexString(255));"
   ],
   [
    "Text operations",
    "Extract a username",
    "Expected result: \"ada\". Take text before the first delimiter.",
    "System.out.println(\"ada!x\".split(\"!\")[0]);"
   ],
   [
    "Number operations",
    "Distance from zero",
    "Expected result: 17. Remove the sign of a difference.",
    "System.out.println(Math.abs(-17));"
   ],
   [
    "Number operations",
    "Cap a batch size",
    "Expected result: 100. Prevent a request from exceeding 100.",
    "System.out.println(Math.min(240,100));"
   ],
   [
    "Number operations",
    "Enforce a lower bound",
    "Expected result: 0. A stock count cannot fall below zero.",
    "System.out.println(Math.max(-5,0));"
   ],
   [
    "Number operations",
    "Clamp a slider",
    "Expected result: 10. Restrict to the closed interval 0 through 10.",
    "System.out.println(Math.max(0,Math.min(12,10)));"
   ],
   [
    "Number operations",
    "Count pages",
    "Expected result: 4. A partial page still needs a slot.",
    "System.out.println(Math.ceil(31/10.0));"
   ],
   [
    "Number operations",
    "Floor negative coordinates",
    "Expected result: -3. Floor moves toward negative infinity.",
    "System.out.println(Math.floor(-2.2));"
   ],
   [
    "Number operations",
    "Truncate toward zero",
    "Expected result: -2. Drop fractional digits without rounding.",
    "System.out.println((int)-2.9);"
   ],
   [
    "Number operations",
    "Round a reading",
    "Expected result: 4. Halfway rounding policies differ across languages.",
    "System.out.println(Math.round(3.8));"
   ],
   [
    "Number operations",
    "Square root",
    "Expected result: 9. Use a nonnegative area to find a square edge.",
    "System.out.println(Math.sqrt(81));"
   ],
   [
    "Number operations",
    "Exponential growth",
    "Expected result: 64. Double a quantity over six periods.",
    "System.out.println(Math.pow(2,6));"
   ],
   [
    "Number operations",
    "Decimal order",
    "Expected result: 3. Count powers of ten in a positive input.",
    "System.out.println(Math.log10(1000));"
   ],
   [
    "Number operations",
    "Find a bucket",
    "Expected result: 2. Modulo maps a positive ID into five partitions.",
    "System.out.println(37%5);"
   ],
   [
    "Number operations",
    "Normalize a negative index",
    "Expected result: 6. Wrap backward into a seven-day cycle.",
    "System.out.println(Math.floorMod(-1,7));"
   ],
   [
    "Number operations",
    "Compute a midpoint",
    "Expected result: 15. Divide the difference before adding the lower bound.",
    "System.out.println(10+(20-10)/2);"
   ],
   [
    "Number operations",
    "Convert Celsius",
    "Expected result: 77. Use floating division for fractional temperatures.",
    "System.out.println(25*1.8+32);"
   ],
   [
    "Number operations",
    "Calculate a discount",
    "Expected result: 850. Work in cents and define rounding for fractional cents.",
    "System.out.println(1000*85/100);"
   ],
   [
    "Number operations",
    "Set a permission bit",
    "Expected result: 5. Bitwise OR keeps existing flags.",
    "System.out.println(4|1);"
   ],
   [
    "Number operations",
    "Mask low bits",
    "Expected result: 11. Keep only the last four bits.",
    "System.out.println(171 & 15);"
   ],
   [
    "Number operations",
    "Shift a bit left",
    "Expected result: 32. Create a mask at zero-based bit five.",
    "System.out.println(1<<5);"
   ],
   [
    "Number operations",
    "Extract a high byte",
    "Expected result: 18. Discard eight low bits from a positive 16-bit value.",
    "System.out.println(4660>>8);"
   ],
   [
    "Data checks",
    "Match a prefix",
    "Expected result: true. Use a case-sensitive comparison.",
    "System.out.println(\"Tea time\".startsWith(\"Tea\"));"
   ],
   [
    "Data checks",
    "Match an extension",
    "Expected result: true. Validate the suffix separately from the file contents.",
    "System.out.println(\"data.csv\".endsWith(\".csv\"));"
   ],
   [
    "Data checks",
    "Contains a phrase",
    "Expected result: true. Search for a literal substring.",
    "System.out.println(\"Tea time\".contains(\"time\"));"
   ],
   [
    "Data checks",
    "Reject blank fields",
    "Expected result: false. Whitespace alone does not supply a name.",
    "System.out.println(!\"  \".isBlank());"
   ],
   [
    "Data checks",
    "Exact string equality",
    "Expected result: false. Case differences matter here.",
    "System.out.println(\"Yes\".equals(\"yes\"));"
   ],
   [
    "Data checks",
    "Compare normalized labels",
    "Expected result: true. Ignore ASCII case for this tag.",
    "System.out.println(\"RED\".equalsIgnoreCase(\"red\"));"
   ],
   [
    "Data checks",
    "Check even parity",
    "Expected result: true. An even number has remainder zero.",
    "System.out.println(42%2==0);"
   ],
   [
    "Data checks",
    "Bound a port",
    "Expected result: true. Both endpoints are valid.",
    "System.out.println(443>=1 && 443<=65535);"
   ],
   [
    "Data checks",
    "Half-open interval",
    "Expected result: false. Exclude the first minute of the next window.",
    "System.out.println(60>=0 && 60<60);"
   ],
   [
    "Data checks",
    "Weekend rule",
    "Expected result: true. Number weekdays from Monday as one.",
    "System.out.println(List.of(6,7).contains(7));"
   ],
   [
    "Data checks",
    "Test a feature flag",
    "Expected result: false. Check for a nonzero masked result.",
    "System.out.println((5&2)!=0);"
   ],
   [
    "Data checks",
    "Power of two",
    "Expected result: true. A positive power of two has exactly one set bit.",
    "System.out.println(16>0 && (16&15)==0);"
   ],
   [
    "Data checks",
    "Tolerance check",
    "Expected result: true. Allow a small absolute error near the expected value.",
    "System.out.println(Math.abs(.1+.2-.3)<1e-8);"
   ],
   [
    "Data checks",
    "Check leap year",
    "Expected result: true. Century years need the additional 400-year rule.",
    "System.out.println(Year.isLeap(2000));"
   ],
   [
    "Collections lab",
    "Count items",
    "Expected result: 4. Duplicate values still contribute to length.",
    "System.out.println(List.of(2,3,3,4).size());"
   ],
   [
    "Collections lab",
    "Count unique IDs",
    "Expected result: 3. Collapse duplicates before counting.",
    "System.out.println(List.of(2,3,3,4).stream().distinct().count());"
   ],
   [
    "Collections lab",
    "Add a series",
    "Expected result: 10. Start the accumulator at zero.",
    "System.out.println(IntStream.of(2,3,5).sum());"
   ],
   [
    "Collections lab",
    "Count matching values",
    "Expected result: 2. Count occurrences rather than distinct keys.",
    "System.out.println(IntStream.of(2,3,3,4).filter(x->x==3).count());"
   ],
   [
    "Collections lab",
    "Check membership",
    "Expected result: false. Look for a missing ID.",
    "System.out.println(List.of(2,3,4).contains(9));"
   ],
   [
    "Collections lab",
    "Read the first element",
    "Expected result: 8. Check for empty input before indexing.",
    "System.out.println(List.of(8,5,1).get(0));"
   ],
   [
    "Objects",
    "Define a method",
    "Keep reusable arithmetic in a named function",
    "int square(int x){return x*x;}"
   ],
   [
    "Objects",
    "Variable arguments",
    "Call total with any number of integer values",
    "int total(int... values){return Arrays.stream(values).sum();}"
   ],
   [
    "Objects",
    "Constructor",
    "Initialize a field from a parameter with the same name",
    "class User {final String name; User(String name){this.name=name;}}"
   ],
   [
    "Objects",
    "Encapsulation",
    "Only a method can update the private field",
    "class Counter {private int n; int next(){return ++n;}}"
   ],
   [
    "Objects",
    "Interface",
    "Describe the contract independent of implementation",
    "interface Price { double cost(int qty); }"
   ],
   [
    "Objects",
    "Lambda",
    "Assign a function to a single-method interface",
    "java.util.function.IntUnaryOperator twice = x -> x*2;"
   ],
   [
    "Objects",
    "Inheritance",
    "Override the parent method with a more specific implementation",
    "class Pet {String sound(){return \"?\";}}\nclass Cat extends Pet {@Override String sound(){return \"Meow\";}}"
   ],
   [
    "Objects",
    "Enum",
    "Constrain order status to a finite set",
    "enum Status { OPEN, PAID, REFUNDED }"
   ],
   [
    "Objects",
    "Static factory",
    "Return a fresh list on every call",
    "class Tags {static List<String> create(){return new ArrayList<>();}}"
   ],
   [
    "Objects",
    "Generic method",
    "Return the same type supplied by the caller",
    "<T> T first(List<T> xs){return xs.get(0);}"
   ],
   [
    "Streams",
    "Stream filter",
    "Keep only strings with at least three letters",
    "Stream.of(\"a\",\"bee\").filter(s->s.length()>=3).collect(Collectors.toList());"
   ],
   [
    "Streams",
    "Method references",
    "Use a reference to an existing method as a transformation",
    "Stream.of(\"a\",\"bee\").map(String::length).forEach(System.out::println);"
   ],
   [
    "Streams",
    "Flat map",
    "Collapse nested lists into a single stream",
    "Stream.of(List.of(1,2),List.of(3)).flatMap(List::stream).count();"
   ],
   [
    "Streams",
    "Partition rows",
    "Create separate groups for passing and failing grades",
    "Stream.of(30,80).collect(Collectors.partitioningBy(x->x>=50));"
   ],
   [
    "Streams",
    "Group by length",
    "Keep a list for each distinct length",
    "Stream.of(\"a\",\"to\",\"be\").collect(Collectors.groupingBy(String::length));"
   ],
   [
    "Streams",
    "Merge duplicate keys",
    "Sum counts for recurring words",
    "Stream.of(\"a\",\"b\",\"a\").collect(Collectors.toMap(s->s,s->1,Integer::sum));"
   ],
   [
    "Streams",
    "Join names",
    "Avoid a trailing delimiter",
    "String.join(\", \",List.of(\"Ada\",\"Lin\"));"
   ],
   [
    "Streams",
    "Sort descending",
    "Reverse natural order without subtraction overflow",
    "Stream.of(2,1,5).sorted(Comparator.reverseOrder()).forEach(System.out::println);"
   ],
   [
    "Streams",
    "Lazy fallback",
    "Compute a fallback only if the Optional is empty",
    "Optional.<String>empty().orElseGet(()->\"guest\");"
   ],
   [
    "Streams",
    "Parallel result",
    "Use stateless reductions for parallel data",
    "IntStream.rangeClosed(1,100).parallel().sum();"
   ],
   [
    "Real projects",
    "Read UTF-8 text",
    "Read small files into memory",
    "Files.readString(Path.of(\"notes.txt\"));"
   ],
   [
    "Real projects",
    "List directory",
    "Close the file stream after traversal",
    "try(var paths=Files.list(Path.of(\".\"))){paths.limit(5).forEach(System.out::println);}"
   ],
   [
    "Real projects",
    "Date calculation",
    "Month arithmetic handles end-of-month rollover Import java.time.LocalDate.",
    "LocalDate.parse(\"2024-01-31\").plusMonths(1);"
   ],
   [
    "Real projects",
    "Async task",
    "Use an executor-backed future for independent work",
    "java.util.concurrent.CompletableFuture.supplyAsync(()->42).thenAccept(System.out::println).join();"
   ],
   [
    "Common mistakes",
    "Compare values",
    "Use equals instead of reference comparison",
    "Objects.equals(new String(\"abc\"),\"abc\");"
   ],
   [
    "Common mistakes",
    "Mutable list",
    "List.of rejects mutation so copy before adding",
    "var ids=new ArrayList<>(List.of(1,2)); ids.add(3);"
   ],
   [
    "Common mistakes",
    "Money precision",
    "Create decimal values from strings to avoid binary rounding",
    "new java.math.BigDecimal(\"0.10\").add(new java.math.BigDecimal(\"0.20\"));"
   ],
   [
    "Common mistakes",
    "Primitive division",
    "Promote before dividing to retain the fractional part",
    "double ratio=(double)1/2;"
   ],
   [
    "Common mistakes",
    "Null fallback",
    "Avoid dereferencing a missing setting",
    "String user=null; Objects.requireNonNullElse(user,\"guest\");"
   ],
   [
    "Common mistakes",
    "Parsing failures",
    "Catch the specific format exception",
    "try { Integer.parseInt(\"abc\"); } catch(NumberFormatException ex){ System.out.println(\"Invalid\"); }"
   ]
  ]
 },
 "html": {
  "name": "HTML",
  "icon": "html5",
  "v": "HTML · Browser",
  "url": "developer.mozilla.org/en-US/docs/Web/HTML",
  "desc": "Build semantic pages, accessible controls, responsive media and forms.",
  "cards": [
   [
    "Document setup",
    "Document skeleton",
    "Declare standards mode, language, encoding and title",
    "<!doctype html>\n<html lang=\"en\"><head><meta charset=\"utf-8\"><title>Notes</title></head><body><main>Notes</main></body></html>"
   ],
   [
    "Document setup",
    "Viewport scaling",
    "Respect device width and user zoom",
    "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">"
   ],
   [
    "Document setup",
    "Search description",
    "Describe this page in the document head",
    "<meta name=\"description\" content=\"A guide to urban trees\">"
   ],
   [
    "Document setup",
    "Canonical URL",
    "Identify the preferred absolute address",
    "<link rel=\"canonical\" href=\"https://example.org/trees/\">"
   ],
   [
    "Document setup",
    "Stylesheet link",
    "Load shared styles from the head",
    "<link rel=\"stylesheet\" href=\"/app.css\">"
   ],
   [
    "Document setup",
    "Print styles",
    "Restrict a separate stylesheet to printing",
    "<link rel=\"stylesheet\" href=\"/print.css\" media=\"print\">"
   ],
   [
    "Document setup",
    "Favicon",
    "Provide a vector icon for supporting browsers",
    "<link rel=\"icon\" href=\"/mark.svg\" type=\"image/svg+xml\">"
   ],
   [
    "Document setup",
    "Module script",
    "Modules defer execution by default",
    "<script type=\"module\" src=\"/main.js\"></script>"
   ],
   [
    "Document setup",
    "Deferred script",
    "Keep execution order for dependent classic scripts",
    "<script defer src=\"/lib.js\"></script>\n<script defer src=\"/page.js\"></script>"
   ],
   [
    "Document setup",
    "Script fallback",
    "Offer a usable link when JavaScript is disabled",
    "<noscript><a href=\"/catalogue\">Browse catalogue</a></noscript>"
   ],
   [
    "Page structure",
    "Article column",
    "Keep long prose near 65 characters per line for easier reading.",
    "<article><h2>Field notes</h2><p>We left before sunrise.</p></article>"
   ],
   [
    "Page structure",
    "Skip destination",
    "Give the main region a target for skip links and leave space for a fixed toolbar.",
    "<main id=\"content\" tabindex=\"-1\"><h1>Dashboard</h1></main>"
   ],
   [
    "Page structure",
    "Skip link",
    "Make the keyboard shortcut to main content visible and easy to activate.",
    "<a href=\"#content\">Skip to content</a>"
   ],
   [
    "Page structure",
    "Site header",
    "Separate the brand and account link across the available width.",
    "<header><strong>Studio</strong><a href=\"/account\">Account</a></header>"
   ],
   [
    "Page structure",
    "Breadcrumb trail",
    "Name the navigation landmark and mark the current page.",
    "<nav aria-label=\"Breadcrumb\"><a href=\"/\">Home</a><span aria-current=\"page\">Notes</span></nav>"
   ],
   [
    "Page structure",
    "Related links",
    "Use a complementary region for supporting content.",
    "<aside aria-label=\"Related\"><a href=\"/guide\">Read the guide</a></aside>"
   ],
   [
    "Page structure",
    "Legal footer",
    "Group legal links at the end of a page and allow wrapping.",
    "<footer><a href=\"/terms\">Terms</a><a href=\"/privacy\">Privacy</a></footer>"
   ],
   [
    "Page structure",
    "Chapter section",
    "Connect the region to its heading using a unique ID.",
    "<section aria-labelledby=\"ch\"><h2 id=\"ch\">Chapter one</h2><p>Start here.</p></section>"
   ],
   [
    "Page structure",
    "Contact block",
    "Use address for contact details belonging to the page or article.",
    "<address><a href=\"mailto:team@example.com\">Contact the team</a></address>"
   ],
   [
    "Page structure",
    "Topic break",
    "Separate shifts in topic without introducing a new heading.",
    "<hr>"
   ],
   [
    "Readable text",
    "Balanced headline",
    "Balance a short heading across lines without forcing breaks.",
    "<h1>Build a better reading list</h1>"
   ],
   [
    "Readable text",
    "Lead paragraph",
    "Use generous line spacing for introductory copy.",
    "<p>Keep your favorite essays in one place.</p>"
   ],
   [
    "Readable text",
    "Inline shortcut",
    "Differentiate a keyboard key from surrounding prose.",
    "<kbd>Esc</kbd>"
   ],
   [
    "Readable text",
    "Code sample",
    "Preserve indentation and scroll long lines inside the code block.",
    "<pre><code>npm run build</code></pre>"
   ],
   [
    "Readable text",
    "Highlight match",
    "Use mark for text relevant to a search result.",
    "<mark>invoice</mark>"
   ],
   [
    "Readable text",
    "Deleted price",
    "Use del to show a removed value without relying on color.",
    "<del>$99</del>"
   ],
   [
    "Readable text",
    "Inserted text",
    "Use ins for newly added wording and offset the underline.",
    "<ins>Free delivery</ins>"
   ],
   [
    "Readable text",
    "Machine date",
    "Supply an ISO date alongside the human-friendly version.",
    "<time datetime=\"2026-04-05\">5 April 2026</time>"
   ],
   [
    "Readable text",
    "Abbreviation hint",
    "Expand important abbreviations in surrounding prose too.",
    "<abbr title=\"Application Programming Interface\">API</abbr>"
   ],
   [
    "Readable text",
    "Block quotation",
    "Link the source through cite and keep attribution visible in surrounding text.",
    "<blockquote cite=\"/interview\"><p>Make time to read.</p></blockquote>"
   ],
   [
    "Rich content",
    "Language switch",
    "Mark a change of language within a paragraph",
    "<p>She said <span lang=\"fr\">merci</span>.</p>"
   ],
   [
    "Rich content",
    "Bidirectional name",
    "Isolate a user-supplied name with unknown direction",
    "<bdi dir=\"auto\">ليلى</bdi>"
   ],
   [
    "Rich content",
    "Phonetic reading",
    "Add a pronunciation annotation",
    "<ruby>東京<rt>とうきょう</rt></ruby>"
   ],
   [
    "Rich content",
    "Chemical formula",
    "Use subscript for molecular counts",
    "H<sub>2</sub>O"
   ],
   [
    "Rich content",
    "Exponent markup",
    "Use superscript for mathematical powers",
    "x<sup>2</sup>"
   ],
   [
    "Rich content",
    "Inline quote",
    "Let the browser add localized quotation marks",
    "<q cite=\"/story\">Come home</q>"
   ],
   [
    "Rich content",
    "Optional break",
    "Offer a wrap point in a long identifier",
    "customer<wbr>Transaction<wbr>History"
   ],
   [
    "Rich content",
    "Escape markup",
    "Show angle brackets without creating a tag",
    "<code>&lt;button&gt;</code>"
   ],
   [
    "Rich content",
    "Value mapping",
    "Attach a machine-readable SKU to a product name",
    "<data value=\"SKU-27\">Blue pen</data>"
   ],
   [
    "Rich content",
    "Sample output",
    "Distinguish command output from typed input",
    "<samp>Build passed</samp>"
   ],
   [
    "Lists and grids",
    "Checklist",
    "Use an unordered list for items without a required order.",
    "<ul><li>Backup</li><li>Review</li></ul>"
   ],
   [
    "Lists and grids",
    "Numbered procedure",
    "Use an ordered list when sequence matters.",
    "<ol><li>Compile</li><li>Test</li></ol>"
   ],
   [
    "Lists and grids",
    "Definition pairs",
    "Put terms in the first column and their definitions in the second.",
    "<dl><dt>CPU</dt><dd>Processor</dd><dt>RAM</dt><dd>Memory</dd></dl>"
   ],
   [
    "Lists and grids",
    "Product tiles",
    "Fit more items automatically as space increases.",
    "<ul><li>Notebook</li><li>Pencil</li></ul>"
   ],
   [
    "Lists and grids",
    "Wrapping tags",
    "Wrap labels onto another line instead of clipping them.",
    "<ul aria-label=\"Tags\"><li>Books</li><li>Art</li></ul>"
   ],
   [
    "Lists and grids",
    "Ranked results",
    "Start numbering at the correct offset on the second results page.",
    "<ol start=\"11\"><li>Lake</li><li>River</li></ol>"
   ],
   [
    "Lists and grids",
    "Invoice table",
    "Use column headers and a caption for screen reader navigation.",
    "<table><caption>Orders</caption><thead><tr><th scope=\"col\">Item</th><th scope=\"col\">Qty</th></tr></thead><tbody><tr><td>Tea</td><td>2</td></tr></tbody></table>"
   ],
   [
    "Lists and grids",
    "Comparison table",
    "A fixed layout keeps equal column widths across rows.",
    "<table><tbody><tr><th scope=\"row\">Free</th><td>2 GB</td></tr><tr><th scope=\"row\">Pro</th><td>50 GB</td></tr></tbody></table>"
   ],
   [
    "Lists and grids",
    "Horizontal menu",
    "Allow a long set of navigation links to scroll locally.",
    "<nav aria-label=\"Topics\"><a href=\"#a\">Archives</a><a href=\"#b\">Books</a></nav>"
   ],
   [
    "Lists and grids",
    "Action menu",
    "Use a list of actions with native buttons inside a form.",
    "<menu><li><button type=\"reset\">Reset</button></li><li><button type=\"submit\">Apply</button></li></menu>"
   ],
   [
    "Input patterns",
    "Email field",
    "Enable email validation and supply a label for assistive technology.",
    "<input aria-label=\"Email\" type=\"email\" name=\"email\" autocomplete=\"email\" required>"
   ],
   [
    "Input patterns",
    "Phone field",
    "Offer a telephone keyboard without forcing one national format.",
    "<input type=\"tel\" name=\"phone\" aria-label=\"Phone\" autocomplete=\"tel\">"
   ],
   [
    "Input patterns",
    "Quantity field",
    "Use min and step for whole units and repeat validation on the server.",
    "<input type=\"number\" min=\"1\" step=\"1\" name=\"qty\" aria-label=\"Quantity\">"
   ],
   [
    "Input patterns",
    "Search form",
    "Use a named field so a GET request includes the query.",
    "<form action=\"/search\" method=\"get\"><input type=\"search\" name=\"q\" aria-label=\"Search\"/><button>Find</button></form>"
   ],
   [
    "Input patterns",
    "Date picker",
    "Use ISO dates for bounds even when browsers localize the control.",
    "<input type=\"date\" min=\"2025-01-01\" aria-label=\"Arrival\" name=\"arrival\">"
   ],
   [
    "Input patterns",
    "Appointment time",
    "Limit selections to office hours using local wall time.",
    "<input type=\"time\" min=\"09:00\" max=\"17:00\" aria-label=\"Appointment\">"
   ],
   [
    "Input patterns",
    "Image upload",
    "Treat accept as a picker hint and validate files on the server.",
    "<input type=\"file\" accept=\"image/png,image/jpeg\" name=\"photo\" aria-label=\"Profile photo\">"
   ],
   [
    "Input patterns",
    "Message box",
    "Allow vertical resizing while protecting the form width.",
    "<textarea name=\"message\" aria-label=\"Message\" maxlength=\"500\"></textarea>"
   ],
   [
    "Input patterns",
    "Country dropdown",
    "Give each option a stable submitted value.",
    "<select name=\"country\" aria-label=\"Country\"><option value=\"IN\">India</option><option value=\"JP\">Japan</option></select>"
   ],
   [
    "Input patterns",
    "Plan choices",
    "Group radio choices with a legend and a shared name.",
    "<fieldset><legend>Plan</legend><label><input type=\"radio\" name=\"plan\" value=\"free\"/> Free</label><label><input type=\"radio\" name=\"plan\" value=\"pro\"/> Pro</label></fieldset>"
   ],
   [
    "Form workflows",
    "POST submission",
    "Send fields in a request body using HTTPS",
    "<form method=\"post\" action=\"/orders\"><button>Confirm</button></form>"
   ],
   [
    "Form workflows",
    "Multipart upload",
    "Use multipart encoding when submitting files",
    "<form method=\"post\" action=\"/upload\" enctype=\"multipart/form-data\"><input type=\"file\" name=\"avatar\"><button>Send</button></form>"
   ],
   [
    "Form workflows",
    "External submitter",
    "Associate a button with a separate form by ID",
    "<form id=\"settings\"></form><button form=\"settings\">Save</button>"
   ],
   [
    "Form workflows",
    "Pattern constraint",
    "Match exactly five digits and show the requirement",
    "<label>Five digits <input pattern=\"[0-9]{5}\" inputmode=\"numeric\" required></label>"
   ],
   [
    "Form workflows",
    "Suggestions",
    "Datalist allows free text beyond the suggested options",
    "<input aria-label=\"City\" list=\"cities\"><datalist id=\"cities\"><option value=\"Delhi\"></datalist>"
   ],
   [
    "Form workflows",
    "Option groups",
    "Label related choices in a long list",
    "<select aria-label=\"Fruit\"><optgroup label=\"Citrus\"><option>Lime</option></optgroup></select>"
   ],
   [
    "Form workflows",
    "Multiple choice",
    "Submit repeated values under a common name",
    "<select multiple name=\"tags\" aria-label=\"Tags\"><option>JS</option><option>CSS</option></select>"
   ],
   [
    "Form workflows",
    "Linked hint",
    "Use aria-describedby to connect a constraint to its field",
    "<input aria-label=\"Alias\" aria-describedby=\"hint\"><p id=\"hint\">Letters only</p>"
   ],
   [
    "Form workflows",
    "Color picker",
    "Set the initial color using hexadecimal RGB",
    "<input type=\"color\" name=\"brand\" value=\"#111111\" aria-label=\"Brand\">"
   ],
   [
    "Form workflows",
    "Calculated result",
    "Identify source fields by their IDs and update the output in script",
    "<output for=\"qty price\" name=\"total\">0</output>"
   ],
   [
    "Accessible controls",
    "Checkbox label",
    "Wrap the input so the entire label toggles the option.",
    "<label><input type=\"checkbox\" name=\"alerts\"/> Send alerts</label>"
   ],
   [
    "Accessible controls",
    "Range slider",
    "Use a range input for approximate values and include the bounds.",
    "<input type=\"range\" min=\"0\" max=\"10\" step=\"1\" aria-label=\"Volume\">"
   ],
   [
    "Accessible controls",
    "Read-only code",
    "Allow copying a reference while preventing edits.",
    "<input readonly aria-label=\"Reference\" value=\"INV-7\">"
   ],
   [
    "Accessible controls",
    "Submit order",
    "Give a primary action a large target and explicit type.",
    "<button type=\"submit\">Place order</button>"
   ],
   [
    "Accessible controls",
    "Disabled action",
    "Use the native disabled attribute to prevent interaction.",
    "<button disabled type=\"button\">Saving…</button>"
   ],
   [
    "Accessible controls",
    "Reset form",
    "Keep the reset action visually distinct from submission.",
    "<button type=\"reset\">Reset fields</button>"
   ],
   [
    "Accessible controls",
    "Expandable answer",
    "Use native disclosure behavior without a click handler.",
    "<details><summary>Shipping times</summary><p>Two days.</p></details>"
   ],
   [
    "Accessible controls",
    "Live status",
    "Update an existing status region when an operation finishes.",
    "<p role=\"status\">Saved</p>"
   ],
   [
    "Accessible controls",
    "Validation alert",
    "Use an alert for an urgent error and include corrective text.",
    "<p role=\"alert\">Enter a valid date.</p>"
   ],
   [
    "Accessible controls",
    "Accessible progress",
    "Set max and value to report determinate completion.",
    "<progress value=\"65\" max=\"100\" aria-label=\"Upload\">65%</progress>"
   ],
   [
    "Media and links",
    "Avatar crop",
    "Reserve space before the portrait loads and preserve its proportions.",
    "<img src=\"/avatar.jpg\" alt=\"Ada\" width=\"64\" height=\"64\">"
   ],
   [
    "Media and links",
    "Lazy photograph",
    "Defer offscreen images and preserve the original aspect ratio.",
    "<img src=\"/lake.jpg\" alt=\"Lake at dusk\" loading=\"lazy\" width=\"800\" height=\"500\">"
   ],
   [
    "Media and links",
    "Decorative banner",
    "An empty alt hides purely decorative imagery from screen readers.",
    "<img src=\"/texture.jpg\" alt=\"\">"
   ],
   [
    "Media and links",
    "Captioned figure",
    "Connect the visible caption to its illustration.",
    "<figure><img src=\"/chart.png\" alt=\"Sales grew by 20%\"/><figcaption>Quarterly sales</figcaption></figure>"
   ],
   [
    "Media and links",
    "Responsive video",
    "Supply a caption track and native playback controls.",
    "<video controls><source src=\"/demo.mp4\" type=\"video/mp4\"/><track kind=\"captions\" src=\"/demo.vtt\" label=\"English\" srclang=\"en\"/></video>"
   ],
   [
    "Media and links",
    "Audio player",
    "Provide a companion transcript for spoken content.",
    "<audio controls preload=\"metadata\" src=\"/lecture.ogg\">Audio unavailable</audio>"
   ],
   [
    "Media and links",
    "Embedded map",
    "Use a descriptive frame title and defer below-the-fold loading.",
    "<iframe title=\"Campus map\" src=\"/map\" loading=\"lazy\"></iframe>"
   ],
   [
    "Media and links",
    "Download report",
    "Use the download hint for a same-origin file and include its format.",
    "<a href=\"/report.pdf\" download>Download PDF</a>"
   ],
   [
    "Media and links",
    "Phone link",
    "Use an international dialing URI while formatting the displayed number.",
    "<a href=\"tel:+12025550123\">+1 202 555 0123</a>"
   ],
   [
    "Media and links",
    "External guide",
    "Tell readers when a new browsing context will open.",
    "<a href=\"https://example.org\" target=\"_blank\" rel=\"noopener\">Guide (new tab)</a>"
   ],
   [
    "Browser features",
    "Native popover",
    "Use a declarative trigger and matching popover ID",
    "<button popovertarget=\"note\">Help</button><div id=\"note\" popover>Enter a city</div>"
   ],
   [
    "Browser features",
    "Close dialog",
    "A dialog method form closes the containing dialog locally",
    "<dialog open><form method=\"dialog\"><button>Close</button></form></dialog>"
   ],
   [
    "Browser features",
    "Reusable template",
    "Template contents stay inert until cloned by script",
    "<template id=\"row\"><li class=\"item\"></li></template>"
   ],
   [
    "Browser features",
    "Art direction",
    "Switch the crop by viewport and keep an img fallback",
    "<picture><source media=\"(min-width:50em)\" srcset=\"/wide.jpg\"><img src=\"/small.jpg\" alt=\"City skyline\"></picture>"
   ],
   [
    "Common mistakes",
    "Missing button type",
    "An ordinary form button may submit by default",
    "<button type=\"button\">Preview</button>"
   ],
   [
    "Common mistakes",
    "Duplicate IDs",
    "Give each explicit label a unique matching input ID",
    "<label for=\"billing\">Billing</label><input id=\"billing\"><label for=\"shipping\">Shipping</label><input id=\"shipping\">"
   ],
   [
    "Common mistakes",
    "Boolean attributes",
    "Omit disabled entirely to enable a control",
    "<button>Enabled</button>"
   ],
   [
    "Common mistakes",
    "Icon-only action",
    "Give an icon button an accessible name",
    "<button aria-label=\"Close\"><span aria-hidden=\"true\">×</span></button>"
   ],
   [
    "Common mistakes",
    "Placeholder labels",
    "Keep a visible label after the user begins typing",
    "<label>Name <input placeholder=\"Ada Lee\"></label>"
   ],
   [
    "Common mistakes",
    "Nested links",
    "Use sibling interactive elements to keep separate focus targets",
    "<a href=\"/post\">Read</a> <button type=\"button\">Save</button>"
   ]
  ]
 },
 "nodejs": {
  "name": "Node.js",
  "icon": "nodedotjs",
  "v": "Node.js 22+ · ES modules",
  "url": "nodejs.org/api/",
  "desc": "Run snippets in .mjs files. Use a scratch folder for file operations and your terminal for npm commands.",
  "cards": [
   [
    "Runtime",
    "Version details",
    "Compare the Node and V8 versions used locally.",
    "console.log(process.version,process.versions.v8);"
   ],
   [
    "Runtime",
    "Script arguments",
    "Skip the runtime and script paths.",
    "console.log(process.argv.slice(2));"
   ],
   [
    "Runtime",
    "Environment mode",
    "Supply a default for local development.",
    "const mode=process.env.NODE_ENV ?? 'development';"
   ],
   [
    "Runtime",
    "Working folder",
    "Resolve paths relative to the process launch location.",
    "console.log(process.cwd());"
   ],
   [
    "Runtime",
    "Module location",
    "Resolve a sibling file using the module URL.",
    "const config=new URL('./settings.json',import.meta.url);"
   ],
   [
    "Runtime",
    "Process ID",
    "Match application logs to an operating system process.",
    "console.log(process.pid);"
   ],
   [
    "Runtime",
    "Platform details",
    "Select binaries for the correct operating system and CPU.",
    "console.log(process.platform,process.arch);"
   ],
   [
    "Runtime",
    "Runtime duration",
    "Measure seconds since the process started.",
    "console.log(process.uptime());"
   ],
   [
    "Runtime",
    "Exit status",
    "Signal failure after pending output has drained.",
    "if(!process.env.PORT){console.error('Missing PORT');process.exitCode=1;}"
   ],
   [
    "Runtime",
    "JSON output",
    "Write a machine-readable record with one newline.",
    "process.stdout.write(JSON.stringify({ok:true})+'\\n');"
   ],
   [
    "File operations",
    "Read a document",
    "Pass an encoding to receive text instead of a Buffer.",
    "import * as fs from 'node:fs/promises';\nconst text=await fs.readFile('notes.txt','utf8');"
   ],
   [
    "File operations",
    "Exclusive create",
    "Fail when the file already exists to protect earlier results.",
    "import * as fs from 'node:fs/promises';\nawait fs.writeFile('report.txt','Ready\\n',{flag:'wx'});"
   ],
   [
    "File operations",
    "Append an event",
    "Add one JSON record per line.",
    "import * as fs from 'node:fs/promises';\nawait fs.appendFile('events.ndjson',JSON.stringify({at:Date.now()})+'\\n');"
   ],
   [
    "File operations",
    "Prepare folders",
    "Create missing parent directories for an export.",
    "import * as fs from 'node:fs/promises';\nawait fs.mkdir('out/reports',{recursive:true});"
   ],
   [
    "File operations",
    "Inspect file size",
    "Measure bytes without loading contents.",
    "import * as fs from 'node:fs/promises';\nconst info=await fs.stat('notes.txt');console.log(info.size);"
   ],
   [
    "File operations",
    "List folders",
    "Use directory entries to avoid an extra stat per name.",
    "import * as fs from 'node:fs/promises';\nconst files=await fs.readdir('.',{withFileTypes:true});console.log(files.filter(x=>x.isDirectory()));"
   ],
   [
    "File operations",
    "Resolve link",
    "Print the canonical path after resolving symbolic links.",
    "import * as fs from 'node:fs/promises';\nconsole.log(await fs.realpath('.'));"
   ],
   [
    "File operations",
    "Read symlink target",
    "Inspect the link itself instead of following it.",
    "import * as fs from 'node:fs/promises';\nconsole.log(await fs.readlink('current'));"
   ],
   [
    "File operations",
    "Temporary directory",
    "Generate a unique name under the working folder.",
    "import * as fs from 'node:fs/promises';\nconst dir=await fs.mkdtemp('demo-');"
   ],
   [
    "File operations",
    "Safe file copy",
    "Prevent replacing an existing backup.",
    "import * as fs from 'node:fs/promises';\nawait fs.copyFile('notes.txt','notes.bak',fs.constants.COPYFILE_EXCL);"
   ],
   [
    "File operations",
    "Check file type",
    "Use lstat to detect a symbolic link.",
    "import * as fs from 'node:fs/promises';\nconsole.log((await fs.lstat('current')).isSymbolicLink());"
   ],
   [
    "File operations",
    "Partial read",
    "Close the descriptor in finally even when the read fails.",
    "import * as fs from 'node:fs/promises';\nconst f=await fs.open('notes.txt','r');\ntry {const {buffer,bytesRead}=await f.read(Buffer.alloc(32),0,32,0);console.log(buffer.subarray(0,bytesRead));} finally {await f.close();}"
   ],
   [
    "File operations",
    "Directory iterator",
    "Avoid building a full list for large directories.",
    "import * as fs from 'node:fs/promises';\nfor await(const item of await fs.opendir('.')) console.log(item.name);"
   ],
   [
    "File operations",
    "Watch configuration",
    "File events can be coalesced so reload the complete configuration.",
    "import * as fs from 'node:fs/promises';\nfor await(const event of fs.watch('./config')) console.log(event);"
   ],
   [
    "File operations",
    "Load JSON",
    "Parse application settings and validate fields before use.",
    "import * as fs from 'node:fs/promises';\nconst config=JSON.parse(await fs.readFile('settings.json','utf8'));"
   ],
   [
    "Path tools",
    "Join segments",
    "Use the host platform separator.",
    "import * as path from 'node:path';\nconsole.log(path.join('out','data','index.csv'));"
   ],
   [
    "Path tools",
    "Absolute name",
    "Anchor a relative path to the working folder.",
    "import * as path from 'node:path';\nconsole.log(path.resolve('config','dev.json'));"
   ],
   [
    "Path tools",
    "Parent directory",
    "Drop the file component from a path.",
    "import * as path from 'node:path';\nconsole.log(path.dirname('/srv/logs/app.log'));"
   ],
   [
    "Path tools",
    "File name",
    "Strip only the supplied suffix.",
    "import * as path from 'node:path';\nconsole.log(path.basename('a/notes.md','.md'));"
   ],
   [
    "Path tools",
    "Last extension",
    "Return the final extension including its leading dot.",
    "import * as path from 'node:path';\nconsole.log(path.extname('bundle.min.js'));"
   ],
   [
    "Path tools",
    "Path parts",
    "Read the stem and extension independently.",
    "import * as path from 'node:path';\nconst {name,ext}=path.parse('out/photo.jpg');"
   ],
   [
    "Path tools",
    "Normalize segments",
    "Collapse redundant separators and parent references.",
    "import * as path from 'node:path';\nconsole.log(path.normalize('a/b/../c'));"
   ],
   [
    "Path tools",
    "Relative route",
    "Calculate a path between two folders.",
    "import * as path from 'node:path';\nconsole.log(path.relative('/app/src','/app/test'));"
   ],
   [
    "Path tools",
    "Platform delimiter",
    "Split the executable search path correctly.",
    "import * as path from 'node:path';\nconsole.log(process.env.PATH?.split(path.delimiter));"
   ],
   [
    "Path tools",
    "Portable URL paths",
    "Use forward slashes for generated URL paths on Windows.",
    "import * as path from 'node:path';\nconsole.log(path.posix.join('/images','cover.jpg'));"
   ],
   [
    "Buffers",
    "UTF-8 bytes",
    "A Unicode character may span several bytes.",
    "console.log(Buffer.byteLength('café','utf8'));"
   ],
   [
    "Buffers",
    "Text conversion",
    "Decode a byte sequence into a string.",
    "console.log(Buffer.from([65,66,67]).toString('utf8'));"
   ],
   [
    "Buffers",
    "Base64 encoding",
    "Convert bytes for text transport.",
    "console.log(Buffer.from('tea').toString('base64'));"
   ],
   [
    "Buffers",
    "Base64 decoding",
    "Recover the original UTF-8 text.",
    "console.log(Buffer.from('dGVh','base64').toString());"
   ],
   [
    "Buffers",
    "Hex dump",
    "Inspect binary data as pairs of digits.",
    "console.log(Buffer.from([0,15,255]).toString('hex'));"
   ],
   [
    "Buffers",
    "Join chunks",
    "Combine a bounded set of byte buffers.",
    "const payload=Buffer.concat([Buffer.from('ab'),Buffer.from('cd')]);"
   ],
   [
    "Buffers",
    "Read a header",
    "Parse a big-endian 16-bit length field.",
    "console.log(Buffer.from([1,0]).readUInt16BE(0));"
   ],
   [
    "Buffers",
    "Write a header",
    "Reserve space before writing an integer.",
    "const b=Buffer.alloc(4);b.writeUInt32LE(42);"
   ],
   [
    "Buffers",
    "Compare bytes",
    "Check content equality independently of object identity.",
    "console.log(Buffer.from('a').equals(Buffer.from('a')));"
   ],
   [
    "Buffers",
    "Find a delimiter",
    "Locate the first line break in a chunk.",
    "console.log(Buffer.from('one\\ntwo').indexOf(10));"
   ],
   [
    "Events and streams",
    "Listen and emit",
    "Register a listener before the first event.",
    "import {EventEmitter} from 'node:events';\nconst bus=new EventEmitter();bus.on('save',console.log);bus.emit('save',42);"
   ],
   [
    "Events and streams",
    "Single listener",
    "Run initialization once even if the event repeats.",
    "import {EventEmitter} from 'node:events';\nconst bus=new EventEmitter();bus.once('ready',()=>console.log('ok'));bus.emit('ready');"
   ],
   [
    "Events and streams",
    "Remove listener",
    "Keep the original callback reference for cleanup.",
    "import {EventEmitter} from 'node:events';\nconst bus=new EventEmitter();const fn=()=>{};bus.on('tick',fn);bus.off('tick',fn);"
   ],
   [
    "Events and streams",
    "Await an event",
    "Register the promise before scheduling the event.",
    "import {once,EventEmitter} from 'node:events';\nconst e=new EventEmitter();const done=once(e,'end');e.emit('end',7);console.log(await done);"
   ],
   [
    "Events and streams",
    "Read chunks",
    "Let asynchronous iteration pace a file read.",
    "import {createReadStream} from 'node:fs';\nfor await(const chunk of createReadStream('data.csv')) console.log(chunk.length);"
   ],
   [
    "Events and streams",
    "Line reader",
    "Handle CRLF input consistently when streaming logs.",
    "import {createInterface} from 'node:readline';\nconst rl=createInterface({input:process.stdin,crlfDelay:Infinity});\nfor await(const line of rl) console.log(line.trim());"
   ],
   [
    "Events and streams",
    "Compress a file",
    "Pipeline propagates errors and manages stream cleanup.",
    "import {pipeline} from 'node:stream/promises';\nimport {createReadStream,createWriteStream} from 'node:fs';\nimport {createGzip} from 'node:zlib';\nawait pipeline(createReadStream('notes.txt'),createGzip(),createWriteStream('notes.gz',{flags:'wx'}));"
   ],
   [
    "Events and streams",
    "Iterable stream",
    "Expose generated chunks through the readable interface.",
    "import {Readable} from 'node:stream';\nReadable.from(['a','b']).pipe(process.stdout);"
   ],
   [
    "Events and streams",
    "Promise timer",
    "Wait without blocking the event loop.",
    "import {setTimeout as delay} from 'node:timers/promises';\nawait delay(200);"
   ],
   [
    "Events and streams",
    "Optional timer",
    "Allow the process to exit if only this timer remains.",
    "setTimeout(()=>console.log('tick'),1000).unref();"
   ],
   [
    "HTTP",
    "Local HTTP server",
    "Listen only on the loopback interface for development.",
    "import {createServer} from 'node:http';\ncreateServer((req,res)=>res.end('Ready')).listen(3000,'127.0.0.1');"
   ],
   [
    "HTTP",
    "JSON handler",
    "Set the media type before writing the response.",
    "export function status(req,res){res.writeHead(200,{'Content-Type':'application/json'});res.end(JSON.stringify({up:true}));}"
   ],
   [
    "HTTP",
    "Method guard",
    "Return supported methods for an unsupported request.",
    "export function getOnly(req,res){if(req.method!=='GET'){res.writeHead(405,{Allow:'GET'});return res.end();}res.end('OK');}"
   ],
   [
    "HTTP",
    "Request query",
    "Supply a fixed base for a relative request URL.",
    "export function query(req){return new URL(req.url,'http://localhost').searchParams.get('q');}"
   ],
   [
    "HTTP",
    "Redirect response",
    "Send a temporary redirect to a fixed local destination.",
    "export function move(req,res){res.writeHead(307,{Location:'/home'});res.end();}"
   ],
   [
    "HTTP",
    "Fetch deadline",
    "Use a bounded timeout for a local service call.",
    "const res=await fetch('http://localhost:3000',{signal:AbortSignal.timeout(3000)});console.log(res.status);"
   ],
   [
    "HTTP",
    "JSON POST",
    "Set content type explicitly when sending a stringified object.",
    "await fetch('http://localhost:3000/items',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:'Tea'})});"
   ],
   [
    "HTTP",
    "Query encoding",
    "Encode reserved punctuation in user-supplied search terms.",
    "const params=new URLSearchParams({q:'a & b',page:'1'});console.log(params.toString());"
   ],
   [
    "HTTP",
    "Parallel status checks",
    "Retain results even when a service is unreachable.",
    "const checks=await Promise.allSettled([3000,4000].map(p=>fetch('http://localhost:'+p,{method:'HEAD'})));"
   ],
   [
    "HTTP",
    "Request duration",
    "Measure wall time with a monotonic performance clock.",
    "const t=performance.now();await fetch('http://localhost:3000/');console.log(performance.now()-t);"
   ],
   [
    "Testing",
    "Unit test",
    "Run the saved test with node --test.",
    "import test from 'node:test';\nimport assert from 'node:assert/strict';\ntest('sum',()=>assert.equal(2+3,5));"
   ],
   [
    "Testing",
    "Object comparison",
    "Compare nested properties by value.",
    "import assert from 'node:assert/strict';\nassert.deepEqual(JSON.parse('{\"id\":1}'),{id:1});"
   ],
   [
    "Testing",
    "Thrown error",
    "Pass a function so the assertion observes the exception.",
    "import assert from 'node:assert/strict';\nassert.throws(()=>JSON.parse('{'),SyntaxError);"
   ],
   [
    "Testing",
    "Rejected promise",
    "Await rejection checks to surface failures in the test runner.",
    "import assert from 'node:assert/strict';\nawait assert.rejects(async()=>{throw Error('offline')},/offline/);"
   ],
   [
    "Testing",
    "Pattern match",
    "Check a generated slug using a regular expression.",
    "import assert from 'node:assert/strict';\nassert.match('post-42',/^post-\\d+$/);"
   ],
   [
    "Testing",
    "Memory snapshot",
    "Compare heap usage with total resident bytes.",
    "const {rss,heapUsed}=process.memoryUsage();console.log({rss,heapUsed});"
   ],
   [
    "Testing",
    "CPU usage",
    "Measure user and system CPU time since a baseline.",
    "const start=process.cpuUsage();JSON.stringify(Array(1000).fill(1));console.log(process.cpuUsage(start));"
   ],
   [
    "Testing",
    "Debug output",
    "Inspect nested values without losing object structure.",
    "console.dir({user:{prefs:{dark:true}}},{depth:null});"
   ],
   [
    "Testing",
    "High-resolution timing",
    "Compute a duration in nanoseconds.",
    "const t=process.hrtime.bigint();Math.sqrt(42);console.log(process.hrtime.bigint()-t);"
   ],
   [
    "Testing",
    "Structured warnings",
    "Attach a searchable code to an operational warning.",
    "process.emitWarning('Missing optional config',{code:'APP_CONFIG'});"
   ],
   [
    "Terminal",
    "Initialize package",
    "Terminal command. Run in an empty project folder to accept npm defaults.",
    "npm init -y"
   ],
   [
    "Terminal",
    "ES module mode",
    "Terminal command. Set the interpretation of local .js files.",
    "npm pkg set type=module"
   ],
   [
    "Terminal",
    "Start script",
    "Terminal command. Add a named command to package.json.",
    "npm pkg set scripts.start=\"node server.js\""
   ],
   [
    "Terminal",
    "Run script",
    "Terminal command. Launch the configured application entry point.",
    "npm start"
   ],
   [
    "Terminal",
    "Install development tool",
    "Terminal command. Keep build dependencies separate from runtime packages.",
    "npm install -D typescript"
   ],
   [
    "Terminal",
    "Dependency inventory",
    "Terminal command. Show top-level packages in the current project.",
    "npm ls --depth=0"
   ],
   [
    "Terminal",
    "Dependency reason",
    "Terminal command. Trace which package requested a nested dependency.",
    "npm explain typescript"
   ],
   [
    "Terminal",
    "Check updates",
    "Terminal command. Compare installed and available releases without changing files.",
    "npm outdated"
   ],
   [
    "Terminal",
    "List scripts",
    "Terminal command. Discover package-defined commands.",
    "npm run"
   ],
   [
    "Terminal",
    "Run tests",
    "Terminal command. Discover and run tests through the built-in runner.",
    "node --test"
   ],
   [
    "Terminal",
    "Watch app",
    "Terminal command. Restart the development entry point after edits.",
    "node --watch server.js"
   ],
   [
    "Terminal",
    "Check syntax",
    "Terminal command. Parse a file without executing its application code.",
    "node --check server.mjs"
   ],
   [
    "Terminal",
    "Environment file",
    "Terminal command. Load local settings before the application starts.",
    "node --env-file=.env server.mjs"
   ],
   [
    "Terminal",
    "Quick evaluation",
    "Terminal command. Print an expression from the terminal.",
    "node -p \"process.versions.node\""
   ],
   [
    "Common mistakes",
    "Async iteration",
    "Await sequential writes instead of ignoring promises in forEach.",
    "import {appendFile} from 'node:fs/promises';\nfor(const row of ['a','b']) await appendFile('out.txt',row+'\\n');"
   ],
   [
    "Common mistakes",
    "Wrong encoding",
    "Set the stream encoding so multibyte characters cross chunks safely.",
    "process.stdin.setEncoding('utf8');\nfor await(const s of process.stdin) console.log(s.length);"
   ],
   [
    "Common mistakes",
    "Port as text",
    "Parse and validate environment values before passing them to listen.",
    "const port=Number(process.env.PORT??3000);if(!Number.isInteger(port)||port<1||port>65535) throw Error('Bad port');"
   ],
   [
    "Common mistakes",
    "Unhandled network status",
    "A completed fetch can still have an HTTP failure status.",
    "const r=await fetch('http://localhost:3000');if(!r.ok) throw Error(String(r.status));"
   ],
   [
    "Common mistakes",
    "Shared buffer view",
    "Copy bytes when later mutations must be isolated.",
    "const a=Buffer.from('abc');const copy=Buffer.from(a.subarray(0,2));copy[0]=90;"
   ],
   [
    "Common mistakes",
    "Path URL conversion",
    "Decode file URLs with a platform-aware helper rather than reading pathname directly.",
    "import {fileURLToPath} from 'node:url';\nconsole.log(fileURLToPath(import.meta.url));"
   ],
   [
    "System APIs",
    "Available workers",
    "Estimate useful parallelism under the current CPU allocation.",
    "import * as os from 'node:os';\nconsole.log(os.availableParallelism());"
   ],
   [
    "System APIs",
    "Temporary path",
    "Locate the platform-specific temporary directory.",
    "import * as os from 'node:os';\nconsole.log(os.tmpdir());"
   ],
   [
    "System APIs",
    "Line endings",
    "Use the system convention when generating local text files.",
    "import * as os from 'node:os';\nconsole.log(['one','two'].join(os.EOL));"
   ],
   [
    "System APIs",
    "Machine uptime",
    "Compare host uptime with process uptime in seconds.",
    "import * as os from 'node:os';\nconsole.log(os.uptime());"
   ],
   [
    "System APIs",
    "Physical memory",
    "Convert system memory bytes to GiB for diagnostics.",
    "import * as os from 'node:os';\nconsole.log((os.totalmem()/2**30).toFixed(2));"
   ]
  ]
 },
 "aws": {
  "name": "AWS",
  "icon": "amazonaws",
  "v": "AWS CLI v2 · Bash",
  "url": "docs.aws.amazon.com/cli/",
  "desc": "Inspect your own account. Select a profile and region first. Replace sample resource names and IDs. Requests can incur charges.",
  "cards": [
   [
    "Account",
    "CLI version",
    "Check installed major version before using v2 syntax.",
    "aws --version"
   ],
   [
    "Account",
    "Profile names",
    "Use a named profile to separate environments.",
    "aws configure list-profiles"
   ],
   [
    "Account",
    "Configuration sources",
    "Check where the active region and credentials were resolved.",
    "aws configure list"
   ],
   [
    "Account",
    "Identity",
    "Confirm account ID and principal ARN before a deployment.",
    "aws sts get-caller-identity"
   ],
   [
    "Account",
    "Profile region",
    "Read the default region stored for the dev profile.",
    "aws configure get region --profile dev"
   ],
   [
    "Account",
    "Regional availability",
    "Check the regions enabled for this account.",
    "aws ec2 describe-regions --query 'Regions[].RegionName'"
   ],
   [
    "Account",
    "Zone status",
    "Check which availability zones can accept resources.",
    "aws ec2 describe-availability-zones --filters Name=state,Values=available"
   ],
   [
    "Account",
    "Organization",
    "Confirm whether the account belongs to an organization.",
    "aws organizations describe-organization"
   ],
   [
    "Account",
    "Account aliases",
    "Find the configured sign-in alias.",
    "aws iam list-account-aliases"
   ],
   [
    "Account",
    "Quotas",
    "Review applied EC2 service quotas.",
    "aws service-quotas list-service-quotas --service-code ec2"
   ],
   [
    "Storage",
    "Buckets",
    "Check bucket locations and creation dates where returned.",
    "aws s3api list-buckets"
   ],
   [
    "Storage",
    "Bucket location",
    "Determine the region before copying objects.",
    "aws s3api get-bucket-location --bucket \"$BUCKET\""
   ],
   [
    "Storage",
    "Bucket versioning",
    "Check whether object history is retained.",
    "aws s3api get-bucket-versioning --bucket \"$BUCKET\""
   ],
   [
    "Storage",
    "Bucket encryption",
    "Inspect default bucket encryption settings.",
    "aws s3api get-bucket-encryption --bucket \"$BUCKET\""
   ],
   [
    "Storage",
    "Bucket lifecycle configuration",
    "Review automatic expiration and transitions.",
    "aws s3api get-bucket-lifecycle-configuration --bucket \"$BUCKET\""
   ],
   [
    "Storage",
    "Public access block",
    "Check the bucket level public access controls.",
    "aws s3api get-public-access-block --bucket \"$BUCKET\""
   ],
   [
    "Storage",
    "Bucket cors",
    "Inspect cross-origin browser rules.",
    "aws s3api get-bucket-cors --bucket \"$BUCKET\""
   ],
   [
    "Storage",
    "Bucket tagging",
    "Review cost allocation labels.",
    "aws s3api get-bucket-tagging --bucket \"$BUCKET\""
   ],
   [
    "Storage",
    "Head object",
    "Check the size and type without downloading the object.",
    "aws s3api head-object --bucket \"$BUCKET\" --key reports/latest.csv"
   ],
   [
    "Storage",
    "Objects v2",
    "List a small sample of report object keys.",
    "aws s3api list-objects-v2 --bucket \"$BUCKET\" --prefix reports/ --max-items 10"
   ],
   [
    "Storage",
    "Object versions",
    "Locate historic versions of a report.",
    "aws s3api list-object-versions --bucket \"$BUCKET\" --prefix reports/latest.csv"
   ],
   [
    "Storage",
    "Multipart uploads",
    "Find unfinished transfers that can incur storage fees.",
    "aws s3api list-multipart-uploads --bucket \"$BUCKET\""
   ],
   [
    "Storage",
    "Bucket replication",
    "Review replication destinations and filters.",
    "aws s3api get-bucket-replication --bucket \"$BUCKET\""
   ],
   [
    "Storage",
    "Bucket notification configuration",
    "Identify event destinations for incoming objects.",
    "aws s3api get-bucket-notification-configuration --bucket \"$BUCKET\""
   ],
   [
    "Storage",
    "Object lock configuration",
    "Check whether retention controls are configured.",
    "aws s3api get-object-lock-configuration --bucket \"$BUCKET\""
   ],
   [
    "Compute",
    "Instances",
    "Find running instance IDs.",
    "aws ec2 describe-instances --filters Name=instance-state-name,Values=running --query 'Reservations[].Instances[].InstanceId'"
   ],
   [
    "Compute",
    "Instance status",
    "Review system and instance health separately.",
    "aws ec2 describe-instance-status --include-all-instances"
   ],
   [
    "Compute",
    "Instance types",
    "Check CPU and memory specifications for a proposed VM.",
    "aws ec2 describe-instance-types --instance-types t3.medium"
   ],
   [
    "Compute",
    "Volumes",
    "Identify unattached volumes before reviewing costs.",
    "aws ec2 describe-volumes --filters Name=status,Values=available"
   ],
   [
    "Compute",
    "Snapshots",
    "List snapshots owned by your account.",
    "aws ec2 describe-snapshots --owner-ids self --max-items 20"
   ],
   [
    "Compute",
    "Images",
    "Review custom machine images.",
    "aws ec2 describe-images --owners self"
   ],
   [
    "Compute",
    "Launch templates",
    "Inspect instance launch templates.",
    "aws ec2 describe-launch-templates"
   ],
   [
    "Compute",
    "Capacity reservations",
    "Check capacity reservations and their utilization.",
    "aws ec2 describe-capacity-reservations"
   ],
   [
    "Compute",
    "Ebs encryption by default",
    "Check the regional default for new EBS volumes.",
    "aws ec2 get-ebs-encryption-by-default"
   ],
   [
    "Compute",
    "Spot instance requests",
    "Review active spot requests.",
    "aws ec2 describe-spot-instance-requests"
   ],
   [
    "Networking",
    "Vpcs",
    "Match VPC identifiers to network ranges.",
    "aws ec2 describe-vpcs --query 'Vpcs[].[VpcId,CidrBlock]'"
   ],
   [
    "Networking",
    "Subnets",
    "Check remaining addresses before a scale-out.",
    "aws ec2 describe-subnets --query 'Subnets[].[SubnetId,AvailableIpAddressCount]'"
   ],
   [
    "Networking",
    "Route tables",
    "Find route targets for each subnet association.",
    "aws ec2 describe-route-tables"
   ],
   [
    "Networking",
    "Nat gateways",
    "Check the state of managed NAT devices.",
    "aws ec2 describe-nat-gateways"
   ],
   [
    "Networking",
    "Internet gateways",
    "Inspect gateway attachments to VPCs.",
    "aws ec2 describe-internet-gateways"
   ],
   [
    "Networking",
    "Addresses",
    "Review allocated public addresses for unused allocations.",
    "aws ec2 describe-addresses"
   ],
   [
    "Networking",
    "Vpc endpoints",
    "Inspect private endpoints and their associated VPCs.",
    "aws ec2 describe-vpc-endpoints"
   ],
   [
    "Networking",
    "Vpc peering connections",
    "Check whether peering requests are active or pending.",
    "aws ec2 describe-vpc-peering-connections"
   ],
   [
    "Networking",
    "Network acls",
    "Inspect your subnet access rules in processing order.",
    "aws ec2 describe-network-acls"
   ],
   [
    "Networking",
    "Network interfaces",
    "Identify the network interfaces attached to a particular instance.",
    "aws ec2 describe-network-interfaces --filters Name=attachment.instance-id,Values=\"$INSTANCE\""
   ],
   [
    "Applications",
    "Scaling groups",
    "Compare desired capacity and running instance counts.",
    "aws autoscaling describe-auto-scaling-groups"
   ],
   [
    "Applications",
    "Scaling activity",
    "Find a failed scale-out and read the cause.",
    "aws autoscaling describe-scaling-activities --max-items 10"
   ],
   [
    "Applications",
    "Load balancers",
    "Find DNS names and provisioning state.",
    "aws elbv2 describe-load-balancers"
   ],
   [
    "Applications",
    "Target groups",
    "Check health check paths and ports.",
    "aws elbv2 describe-target-groups"
   ],
   [
    "Applications",
    "Target health",
    "Find unhealthy backends by reason code.",
    "aws elbv2 describe-target-health --target-group-arn \"$TG\""
   ],
   [
    "Applications",
    "Container repositories",
    "Review image tag mutability.",
    "aws ecr describe-repositories"
   ],
   [
    "Applications",
    "Image metadata",
    "Compare pushed timestamps and digests.",
    "aws ecr describe-images --repository-name demo --max-items 10"
   ],
   [
    "Applications",
    "Cluster list",
    "Locate ECS cluster ARNs.",
    "aws ecs list-clusters"
   ],
   [
    "Applications",
    "ECS services",
    "Identify services in the demo cluster.",
    "aws ecs list-services --cluster demo"
   ],
   [
    "Applications",
    "Stopped tasks",
    "Find recently stopped tasks to investigate a deployment.",
    "aws ecs list-tasks --cluster demo --desired-status STOPPED"
   ],
   [
    "Applications",
    "Kubernetes clusters",
    "Find EKS control planes in the selected region.",
    "aws eks list-clusters"
   ],
   [
    "Applications",
    "Node groups",
    "Check managed worker pools for one cluster.",
    "aws eks list-nodegroups --cluster-name demo"
   ],
   [
    "Applications",
    "Function runtimes",
    "Inventory Lambda versions of language runtimes.",
    "aws lambda list-functions --query 'Functions[].[FunctionName,Runtime]'"
   ],
   [
    "Applications",
    "Function aliases",
    "Review traffic weighting across Lambda versions.",
    "aws lambda list-aliases --function-name demo"
   ],
   [
    "Applications",
    "Event sources",
    "List stream and queue triggers.",
    "aws lambda list-event-source-mappings --function-name demo"
   ],
   [
    "Data services",
    "RDS inventory",
    "Review instance engine versions and status.",
    "aws rds describe-db-instances"
   ],
   [
    "Data services",
    "Database clusters",
    "Check reader and writer endpoints.",
    "aws rds describe-db-clusters"
   ],
   [
    "Data services",
    "Manual backups",
    "Look up snapshot creation times.",
    "aws rds describe-db-snapshots --snapshot-type manual"
   ],
   [
    "Data services",
    "Database events",
    "Inspect recent maintenance events.",
    "aws rds describe-events --duration 60"
   ],
   [
    "Data services",
    "Pending maintenance",
    "Identify required engine or operating system updates.",
    "aws rds describe-pending-maintenance-actions"
   ],
   [
    "Data services",
    "DynamoDB tables",
    "List tables in the current region.",
    "aws dynamodb list-tables"
   ],
   [
    "Data services",
    "Table key schema",
    "Inspect partition and sort keys.",
    "aws dynamodb describe-table --table-name Orders --query Table.KeySchema"
   ],
   [
    "Data services",
    "TTL policy",
    "Check which field expires records.",
    "aws dynamodb describe-time-to-live --table-name Orders"
   ],
   [
    "Data services",
    "Recovery window",
    "Check whether point-in-time recovery is enabled.",
    "aws dynamodb describe-continuous-backups --table-name Orders"
   ],
   [
    "Data services",
    "Cache nodes",
    "Review node configuration and endpoints.",
    "aws elasticache describe-cache-clusters --show-cache-node-info"
   ],
   [
    "Data services",
    "Warehouse status",
    "Inspect Redshift cluster state.",
    "aws redshift describe-clusters"
   ],
   [
    "Data services",
    "Athena workgroups",
    "Find query execution environments.",
    "aws athena list-work-groups"
   ],
   [
    "Data services",
    "Glue catalog",
    "Review available data catalog databases.",
    "aws glue get-databases"
   ],
   [
    "Data services",
    "Data streams",
    "Find Kinesis stream names.",
    "aws kinesis list-streams"
   ],
   [
    "Data services",
    "File systems",
    "Review EFS storage classes and throughput settings.",
    "aws efs describe-file-systems"
   ],
   [
    "Messaging",
    "Queue URLs",
    "Locate application queues by name prefix.",
    "aws sqs list-queues --queue-name-prefix orders"
   ],
   [
    "Messaging",
    "Backlog",
    "Compare visible messages with in-flight deliveries.",
    "aws sqs get-queue-attributes --queue-url \"$QUEUE\" --attribute-names ApproximateNumberOfMessages ApproximateNumberOfMessagesNotVisible"
   ],
   [
    "Messaging",
    "Notification topics",
    "Find SNS topic identifiers.",
    "aws sns list-topics"
   ],
   [
    "Messaging",
    "Topic subscribers",
    "Check confirmation status and protocols.",
    "aws sns list-subscriptions-by-topic --topic-arn \"$TOPIC\""
   ],
   [
    "Messaging",
    "Event buses",
    "Find application event routing domains.",
    "aws events list-event-buses"
   ],
   [
    "Messaging",
    "Scheduled rules",
    "List rules on the default bus.",
    "aws events list-rules"
   ],
   [
    "Messaging",
    "Rule targets",
    "Find where a rule sends events.",
    "aws events list-targets-by-rule --rule daily"
   ],
   [
    "Messaging",
    "State machines",
    "Locate workflow identifiers.",
    "aws stepfunctions list-state-machines"
   ],
   [
    "Messaging",
    "Failed runs",
    "Find recent failed executions to investigate.",
    "aws stepfunctions list-executions --state-machine-arn \"$FLOW\" --status-filter FAILED"
   ],
   [
    "Messaging",
    "Scheduler groups",
    "List schedules grouped by application.",
    "aws scheduler list-schedule-groups"
   ],
   [
    "Operations",
    "Log retention",
    "Compare retention periods across Lambda log groups.",
    "aws logs describe-log-groups --log-group-name-prefix /aws/lambda/ --query 'logGroups[].[logGroupName,retentionInDays]'"
   ],
   [
    "Operations",
    "Recent errors",
    "Filter the last ten minutes of function logs.",
    "aws logs tail /aws/lambda/demo --since 10m --filter-pattern ERROR"
   ],
   [
    "Operations",
    "Alarm state",
    "Inspect alarms currently firing.",
    "aws cloudwatch describe-alarms --state-value ALARM"
   ],
   [
    "Operations",
    "Metric dimensions",
    "Find valid dimension combinations for CPU data.",
    "aws cloudwatch list-metrics --namespace AWS/EC2 --metric-name CPUUtilization"
   ],
   [
    "Operations",
    "Deployment events",
    "Read stack events in reverse chronological order.",
    "aws cloudformation describe-stack-events --stack-name demo --max-items 10"
   ],
   [
    "Operations",
    "Stack resources",
    "Map logical names to physical resources.",
    "aws cloudformation list-stack-resources --stack-name demo"
   ],
   [
    "Operations",
    "Template validation",
    "Check a local template before deployment.",
    "aws cloudformation validate-template --template-body file://stack.yaml"
   ],
   [
    "Operations",
    "Pipeline status",
    "Find the stage blocking a release.",
    "aws codepipeline get-pipeline-state --name demo"
   ],
   [
    "Operations",
    "Build history",
    "Find recent build IDs for one project.",
    "aws codebuild list-builds-for-project --project-name demo --max-items 10"
   ],
   [
    "Operations",
    "Hosted zones",
    "Identify the public or private zone for a domain.",
    "aws route53 list-hosted-zones"
   ],
   [
    "Operations",
    "DNS records",
    "Inspect the configured record sets in your own zone.",
    "aws route53 list-resource-record-sets --hosted-zone-id \"$ZONE\""
   ],
   [
    "Operations",
    "Certificate expiry",
    "Check the renewal deadline of a managed certificate.",
    "aws acm describe-certificate --certificate-arn \"$CERT\" --query Certificate.NotAfter"
   ],
   [
    "Operations",
    "Distribution status",
    "Inspect CloudFront deployments.",
    "aws cloudfront list-distributions --query 'DistributionList.Items[].[Id,Status]'"
   ],
   [
    "Operations",
    "Cost by service",
    "Use an exclusive end date and expect Cost Explorer API charges.",
    "aws ce get-cost-and-usage --time-period Start=2026-01-01,End=2026-02-01 --granularity MONTHLY --metrics UnblendedCost --group-by Type=DIMENSION,Key=SERVICE"
   ],
   [
    "Common mistakes",
    "Wrong environment",
    "Specify a profile on the exact operation being checked.",
    "aws sts get-caller-identity --profile staging"
   ],
   [
    "Common mistakes",
    "Wrong region",
    "Regional resources can appear missing in the default region.",
    "aws lambda list-functions --region us-east-1 --query 'Functions[].FunctionName'"
   ],
   [
    "Common mistakes",
    "Unexpected sync",
    "Preview object transfers before writing anything.",
    "aws s3 sync ./public \"s3://$BUCKET/site/\" --dryrun"
   ],
   [
    "Common mistakes",
    "Hidden pagination",
    "A max-items limit can omit matching records beyond the first page.",
    "aws s3 ls \"s3://$BUCKET/reports/\" --recursive --summarize"
   ],
   [
    "Common mistakes",
    "Shell quoting",
    "Single quotes preserve JMESPath backticks in Bash.",
    "aws ec2 describe-volumes --query 'Volumes[?Size > `100`].VolumeId'"
   ],
   [
    "Common mistakes",
    "Confusing metadata with content",
    "Review object tags separately from HTTP headers.",
    "aws s3api get-object-tagging --bucket \"$BUCKET\" --key reports/latest.csv"
   ]
  ]
 },
 "azure": {
  "name": "Azure",
  "icon": "microsoftazure",
  "v": "Azure CLI · Bash",
  "url": "learn.microsoft.com/cli/azure/",
  "desc": "Explore your subscription. Replace sample names and set RG to your resource group. Some commands require CLI extensions.",
  "cards": [
   [
    "Setup",
    "CLI version",
    "Compare installed extensions and core versions.",
    "az version"
   ],
   [
    "Setup",
    "Interactive login",
    "Choose the right tenant in the browser. For later examples, run RG=your-group-name in Bash first.",
    "az login"
   ],
   [
    "Setup",
    "Current context",
    "Check subscription and tenant before making changes.",
    "az account show"
   ],
   [
    "Setup",
    "Available subscriptions",
    "Look up the subscription ID instead of relying on display names.",
    "az account list -o table"
   ],
   [
    "Setup",
    "Select subscription",
    "Change the CLI default for later commands.",
    "az account set --subscription \"$SUB\""
   ],
   [
    "Setup",
    "Deployment locations",
    "Use the programmatic name for location flags.",
    "az account list-locations -o table"
   ],
   [
    "Setup",
    "Installed extensions",
    "Check extension names and versions when a command is missing.",
    "az extension list -o table"
   ],
   [
    "Setup",
    "CLI defaults",
    "Find implicit groups and locations.",
    "az configure --list-defaults"
   ],
   [
    "Setup",
    "Active cloud",
    "Check which Azure environment is active.",
    "az cloud show"
   ],
   [
    "Setup",
    "Provider status",
    "Check registration before deploying VMs.",
    "az provider show --namespace Microsoft.Compute --query registrationState"
   ],
   [
    "Resource management",
    "Resource groups",
    "Compare group locations and names.",
    "az group list -o table"
   ],
   [
    "Resource management",
    "Group metadata",
    "Review tags and provisioning state.",
    "az group show --name \"$RG\""
   ],
   [
    "Resource management",
    "Group exists",
    "Use the boolean output before automation.",
    "az group exists --name \"$RG\""
   ],
   [
    "Resource management",
    "Resources by type",
    "Inventory the services used by one group.",
    "az resource list --resource-group \"$RG\" --query '[].type' -o tsv"
   ],
   [
    "Resource management",
    "Tagged resources",
    "Find development assets across the subscription.",
    "az resource list --tag env=dev -o table"
   ],
   [
    "Resource management",
    "Management locks",
    "Check whether a lock explains blocked changes.",
    "az lock list --resource-group \"$RG\""
   ],
   [
    "Resource management",
    "Deployment history",
    "Identify the most recent template deployment.",
    "az deployment group list --resource-group \"$RG\" -o table"
   ],
   [
    "Resource management",
    "Deployment errors",
    "Inspect the top-level failure reason.",
    "az deployment group show --resource-group \"$RG\" -n demo --query properties.error"
   ],
   [
    "Resource management",
    "Deployment operations",
    "Find the specific failed resource operation.",
    "az deployment operation group list --resource-group \"$RG\" -n demo"
   ],
   [
    "Resource management",
    "Template preview",
    "Review planned changes without applying the deployment.",
    "az deployment group what-if --resource-group \"$RG\" --template-file main.bicep"
   ],
   [
    "Virtual machines",
    "Machine inventory",
    "Include power state and address information.",
    "az vm list --resource-group \"$RG\" -d -o table"
   ],
   [
    "Virtual machines",
    "Runtime health",
    "Read guest agent and runtime statuses.",
    "az vm get-instance-view --resource-group \"$RG\" -n demo"
   ],
   [
    "Virtual machines",
    "VM specification",
    "Find the configured VM size.",
    "az vm show --resource-group \"$RG\" -n demo --query hardwareProfile"
   ],
   [
    "Virtual machines",
    "Regional sizes",
    "Review subscription restrictions on specific SKUs.",
    "az vm list-skus --location eastus --resource-type virtualMachines --all -o table"
   ],
   [
    "Virtual machines",
    "Regional quota",
    "Compare cores consumed with the available limit.",
    "az vm list-usage --location eastus -o table"
   ],
   [
    "Virtual machines",
    "Machine addresses",
    "Map hostnames to attached network interfaces.",
    "az vm list-ip-addresses --resource-group \"$RG\" -n demo"
   ],
   [
    "Virtual machines",
    "Guest extensions",
    "Inspect installed VM agents.",
    "az vm extension list --resource-group \"$RG\" --vm-name demo -o table"
   ],
   [
    "Virtual machines",
    "Managed disks",
    "Look for unattached storage and size mismatches.",
    "az disk list --resource-group \"$RG\" -o table"
   ],
   [
    "Virtual machines",
    "Disk snapshots",
    "Review recovery points before a maintenance window.",
    "az snapshot list --resource-group \"$RG\" -o table"
   ],
   [
    "Virtual machines",
    "Scale sets",
    "Find groups of interchangeable instances.",
    "az vmss list --resource-group \"$RG\" -o table"
   ],
   [
    "Virtual machines",
    "Scale set members",
    "Check individual instance provisioning.",
    "az vmss list-instances --resource-group \"$RG\" -n pool -o table"
   ],
   [
    "Virtual machines",
    "Autoscale rules",
    "Review thresholds and capacity limits.",
    "az monitor autoscale list --resource-group \"$RG\""
   ],
   [
    "Virtual machines",
    "Availability sets",
    "Review fault and update domain placement.",
    "az vm availability-set list --resource-group \"$RG\" -o table"
   ],
   [
    "Virtual machines",
    "Custom images",
    "Locate managed images available for deployment.",
    "az image list --resource-group \"$RG\" -o table"
   ],
   [
    "Virtual machines",
    "Image galleries",
    "Identify shared image galleries.",
    "az sig list --resource-group \"$RG\""
   ],
   [
    "Networking",
    "Virtual networks",
    "Compare address spaces.",
    "az network vnet list --resource-group \"$RG\" -o table"
   ],
   [
    "Networking",
    "Subnet ranges",
    "Check address prefixes before allocating space.",
    "az network vnet subnet list --resource-group \"$RG\" --vnet-name demo -o table"
   ],
   [
    "Networking",
    "Peer links",
    "Review connectivity state between networks.",
    "az network vnet peering list --resource-group \"$RG\" --vnet-name demo"
   ],
   [
    "Networking",
    "Interface inventory",
    "Map interfaces to virtual machines.",
    "az network nic list --resource-group \"$RG\" -o table"
   ],
   [
    "Networking",
    "Public IP resources",
    "Check allocation methods and associations.",
    "az network public-ip list --resource-group \"$RG\" -o table"
   ],
   [
    "Networking",
    "Routing tables",
    "Review user-defined routing.",
    "az network route-table list --resource-group \"$RG\""
   ],
   [
    "Networking",
    "Network groups",
    "Find security groups applied in this resource group.",
    "az network nsg list --resource-group \"$RG\" -o table"
   ],
   [
    "Networking",
    "Rule priorities",
    "Review processing order for your network rules.",
    "az network nsg rule list --resource-group \"$RG\" --nsg-name demo -o table"
   ],
   [
    "Networking",
    "Load balancers",
    "Identify frontend IPs and backend pools.",
    "az network lb list --resource-group \"$RG\""
   ],
   [
    "Networking",
    "Health probes",
    "Compare probe ports with application listeners.",
    "az network lb probe list --resource-group \"$RG\" --lb-name demo"
   ],
   [
    "Networking",
    "Application gateways",
    "Locate HTTP ingress resources.",
    "az network application-gateway list --resource-group \"$RG\" -o table"
   ],
   [
    "Networking",
    "Gateway health",
    "Read the reasons backends are unhealthy.",
    "az network application-gateway show-backend-health --resource-group \"$RG\" -n demo"
   ],
   [
    "Networking",
    "Private endpoints",
    "Review service connection approval state.",
    "az network private-endpoint list --resource-group \"$RG\""
   ],
   [
    "Networking",
    "DNS zones",
    "Review authoritative zones.",
    "az network dns zone list --resource-group \"$RG\""
   ],
   [
    "Networking",
    "Record sets",
    "Check records and TTLs before a migration.",
    "az network dns record-set list --resource-group \"$RG\" -z example.org -o table"
   ],
   [
    "Storage",
    "Storage accounts",
    "Review replication types and locations.",
    "az storage account list --resource-group \"$RG\" -o table"
   ],
   [
    "Storage",
    "Blob properties",
    "Check versioning and retention.",
    "az storage account blob-service-properties show --resource-group \"$RG\" --account-name \"$STORE\""
   ],
   [
    "Storage",
    "Containers",
    "Use your signed-in identity for data access.",
    "az storage container list --account-name \"$STORE\" --auth-mode login -o table"
   ],
   [
    "Storage",
    "Blob names",
    "List file names without downloading data.",
    "az storage blob list -c reports --account-name \"$STORE\" --auth-mode login --query '[].name'"
   ],
   [
    "Storage",
    "File presence",
    "Check whether an export finished.",
    "az storage blob exists -c reports -n today.csv --account-name \"$STORE\" --auth-mode login"
   ],
   [
    "Storage",
    "Blob metadata",
    "Check size and content type.",
    "az storage blob show -c reports -n today.csv --account-name \"$STORE\" --auth-mode login --query properties"
   ],
   [
    "Storage",
    "Lifecycle policy",
    "Review tier transitions and expiration rules.",
    "az storage account management-policy show --resource-group \"$RG\" --account-name \"$STORE\""
   ],
   [
    "Storage",
    "File shares",
    "Inspect managed file shares.",
    "az storage share-rm list --resource-group \"$RG\" --storage-account \"$STORE\""
   ],
   [
    "Storage",
    "Storage firewalls",
    "Review allowed networks for an account.",
    "az storage account network-rule list --resource-group \"$RG\" --account-name \"$STORE\""
   ],
   [
    "Storage",
    "Regional storage usage",
    "Review regional account quotas.",
    "az storage account show-usage --location eastus"
   ],
   [
    "Applications",
    "Web apps",
    "Check runtime state and hostnames.",
    "az webapp list --resource-group \"$RG\" -o table"
   ],
   [
    "Applications",
    "App service plans",
    "Map services to compute plans.",
    "az appservice plan list --resource-group \"$RG\" -o table"
   ],
   [
    "Applications",
    "Staging slots",
    "Check slot names before a swap.",
    "az webapp deployment slot list --resource-group \"$RG\" -n \"$APP\""
   ],
   [
    "Applications",
    "Runtime stack",
    "Inspect the configured Linux runtime.",
    "az webapp config show --resource-group \"$RG\" -n \"$APP\" --query linuxFxVersion"
   ],
   [
    "Applications",
    "App hostnames",
    "Review configured domain bindings.",
    "az webapp config hostname list --resource-group \"$RG\" --webapp-name \"$APP\""
   ],
   [
    "Applications",
    "Web logs",
    "Stream configured logs until Ctrl+C.",
    "az webapp log tail --resource-group \"$RG\" -n \"$APP\""
   ],
   [
    "Applications",
    "Function apps",
    "Find serverless apps and their states.",
    "az functionapp list --resource-group \"$RG\" -o table"
   ],
   [
    "Applications",
    "Function names",
    "Locate deployed functions.",
    "az functionapp function list --resource-group \"$RG\" -n \"$APP\" --query '[].name'"
   ],
   [
    "Applications",
    "Container apps",
    "Inspect serverless container apps.",
    "az containerapp list --resource-group \"$RG\" -o table"
   ],
   [
    "Applications",
    "Revisions",
    "Review active revisions and traffic.",
    "az containerapp revision list --resource-group \"$RG\" -n demo -o table"
   ],
   [
    "Applications",
    "Registry inventory",
    "Find registry names and login servers.",
    "az acr list --resource-group \"$RG\" -o table"
   ],
   [
    "Applications",
    "Repository list",
    "Find available container image names.",
    "az acr repository list -n \"$REGISTRY\" -o table"
   ],
   [
    "Applications",
    "Image tags",
    "Find recent releases.",
    "az acr repository show-tags -n \"$REGISTRY\" --repository demo --orderby time_desc --top 5"
   ],
   [
    "Applications",
    "Managed clusters",
    "Check provisioning state and Kubernetes versions.",
    "az aks list --resource-group \"$RG\" -o table"
   ],
   [
    "Applications",
    "Worker pools",
    "Review autoscaling and VM sizes.",
    "az aks nodepool list --resource-group \"$RG\" --cluster-name demo -o table"
   ],
   [
    "Data services",
    "SQL servers",
    "Identify logical database servers.",
    "az sql server list --resource-group \"$RG\" -o table"
   ],
   [
    "Data services",
    "SQL databases",
    "Review service tiers and states.",
    "az sql db list --resource-group \"$RG\" --server \"$SERVER\" -o table"
   ],
   [
    "Data services",
    "Database size limit",
    "Check configured capacity in bytes.",
    "az sql db show --resource-group \"$RG\" -s \"$SERVER\" -n demo --query maxSizeBytes"
   ],
   [
    "Data services",
    "Elastic pools",
    "Check shared database resources.",
    "az sql elastic-pool list --resource-group \"$RG\" -s \"$SERVER\""
   ],
   [
    "Data services",
    "PostgreSQL instances",
    "Review flexible server versions.",
    "az postgres flexible-server list --resource-group \"$RG\" -o table"
   ],
   [
    "Data services",
    "MySQL instances",
    "Identify managed MySQL hosts.",
    "az mysql flexible-server list --resource-group \"$RG\" -o table"
   ],
   [
    "Data services",
    "Cosmos accounts",
    "Inspect database account deployment.",
    "az cosmosdb list --resource-group \"$RG\" -o table"
   ],
   [
    "Data services",
    "Cosmos databases",
    "Find databases using the SQL API.",
    "az cosmosdb sql database list --resource-group \"$RG\" -a \"$ACCOUNT\" --query '[].name'"
   ],
   [
    "Data services",
    "Messaging namespaces",
    "Find Service Bus endpoints.",
    "az servicebus namespace list --resource-group \"$RG\" -o table"
   ],
   [
    "Data services",
    "Service Bus queues",
    "Inspect queue state and message counts.",
    "az servicebus queue list --resource-group \"$RG\" --namespace-name \"$NS\" -o table"
   ],
   [
    "Data services",
    "Topic subscriptions",
    "Review message fanout.",
    "az servicebus topic subscription list --resource-group \"$RG\" --namespace-name \"$NS\" --topic-name events"
   ],
   [
    "Data services",
    "Event Hubs",
    "Review partition counts.",
    "az eventhubs eventhub list --resource-group \"$RG\" --namespace-name \"$NS\""
   ],
   [
    "Data services",
    "Search services",
    "Check indexed search resources.",
    "az search service list --resource-group \"$RG\""
   ],
   [
    "Data services",
    "Vault inventory",
    "Review managed vault locations.",
    "az keyvault list --resource-group \"$RG\" -o table"
   ],
   [
    "Data services",
    "Managed identities",
    "Map user-assigned identities to resources.",
    "az identity list --resource-group \"$RG\" -o table"
   ],
   [
    "Monitoring",
    "Activity log",
    "Trace failed control-plane actions.",
    "az monitor activity-log list --resource-group \"$RG\" --offset 2h --status Failed"
   ],
   [
    "Monitoring",
    "Metric names",
    "Discover valid measurement names.",
    "az monitor metrics list-definitions --resource \"$ID\" --query '[].name.value'"
   ],
   [
    "Monitoring",
    "CPU history",
    "Inspect five-minute VM measurements.",
    "az monitor metrics list --resource \"$VM_ID\" --metric \"Percentage CPU\" --interval PT5M"
   ],
   [
    "Monitoring",
    "Alert rules",
    "Review thresholds and target scopes.",
    "az monitor metrics alert list --resource-group \"$RG\""
   ],
   [
    "Monitoring",
    "Log workspaces",
    "Find workspace identifiers.",
    "az monitor log-analytics workspace list --resource-group \"$RG\" -o table"
   ],
   [
    "Monitoring",
    "Heartbeat query",
    "Find the latest check-in per host.",
    "az monitor log-analytics query -w \"$WORKSPACE\" --analytics-query 'Heartbeat | summarize max(TimeGenerated) by Computer'"
   ],
   [
    "Monitoring",
    "Diagnostic sinks",
    "Check log and metric destinations.",
    "az monitor diagnostic-settings list --resource \"$ID\""
   ],
   [
    "Monitoring",
    "Notification groups",
    "Inspect configured alert delivery groups.",
    "az monitor action-group list --resource-group \"$RG\""
   ],
   [
    "Monitoring",
    "Policy assignments",
    "Look for policies affecting deployment.",
    "az policy assignment list --resource-group \"$RG\""
   ],
   [
    "Common mistakes",
    "Ambiguous subscription",
    "Override the default subscription explicitly.",
    "az group list --subscription \"$SUB\" -o table"
   ],
   [
    "Common mistakes",
    "Unwanted quotes",
    "Use plain text when assigning an ID in Bash.",
    "az account show --query id -o tsv"
   ],
   [
    "Common mistakes",
    "Name unavailable",
    "Storage account names have global uniqueness constraints.",
    "az storage account check-name --name \"$STORE\""
   ],
   [
    "Common mistakes",
    "Unsupported upgrade",
    "Inspect valid upgrade targets before scheduling maintenance.",
    "az aks get-upgrades --resource-group \"$RG\" -n demo -o table"
   ],
   [
    "Common mistakes",
    "Wrong tenant",
    "Confirm the tenant separately from the subscription.",
    "az account show --query tenantId -o tsv"
   ],
   [
    "Common mistakes",
    "Missing role scope",
    "Include inherited roles when troubleshooting permissions.",
    "az role assignment list --scope \"$ID\" --include-inherited"
   ]
  ]
 },
 "kubernetes": {
  "name": "Kubernetes",
  "icon": "kubernetes",
  "v": "kubectl · Bash",
  "url": "kubernetes.io/docs/",
  "desc": "Work with workloads, services and configuration. Verify the current context and namespace before changing resources.",
  "cards": [
   [
    "Context",
    "Client version",
    "Confirm which kubectl binary is active.",
    "kubectl version --client"
   ],
   [
    "Context",
    "Cluster endpoint",
    "Check which control plane answers.",
    "kubectl cluster-info"
   ],
   [
    "Context",
    "Active context",
    "Confirm the target before making edits.",
    "kubectl config current-context"
   ],
   [
    "Context",
    "Known contexts",
    "See the cluster, user and namespace together.",
    "kubectl config get-contexts"
   ],
   [
    "Context",
    "Switch context",
    "Change the active selection to a configured development cluster.",
    "kubectl config use-context dev"
   ],
   [
    "Context",
    "Default namespace",
    "Persist a namespace for the current context.",
    "kubectl config set-context --current --namespace=demo"
   ],
   [
    "Context",
    "Current namespace",
    "An empty value usually means default.",
    "kubectl config view --minify -o jsonpath='{..namespace}'"
   ],
   [
    "Context",
    "Resource catalog",
    "Find namespaced objects supported by this server.",
    "kubectl api-resources --namespaced=true"
   ],
   [
    "Context",
    "API groups",
    "Check a manifest version against the cluster.",
    "kubectl api-versions"
   ],
   [
    "Context",
    "Permission test",
    "Check whether your current identity may read pods.",
    "kubectl auth can-i get pods -n demo"
   ],
   [
    "Discovery",
    "Namespaces",
    "Review lifecycle state.",
    "kubectl get namespaces"
   ],
   [
    "Discovery",
    "Nodes",
    "Review operating systems and kubelet versions.",
    "kubectl get nodes -o wide"
   ],
   [
    "Discovery",
    "Label inventory",
    "Find labels available for selectors.",
    "kubectl get pods --show-labels"
   ],
   [
    "Discovery",
    "Select application",
    "Limit results to one workload.",
    "kubectl get pods -l app=web"
   ],
   [
    "Discovery",
    "Select environments",
    "Use set membership for multiple environments.",
    "kubectl get deployments -l 'env in (dev,test)'"
   ],
   [
    "Discovery",
    "Field selectors",
    "Investigate pods waiting to run.",
    "kubectl get pods --field-selector=status.phase=Pending"
   ],
   [
    "Discovery",
    "Cross-namespace list",
    "Include the namespace in each row.",
    "kubectl get pods -A"
   ],
   [
    "Discovery",
    "Sort by age",
    "Show newly created objects last.",
    "kubectl get pods --sort-by=.metadata.creationTimestamp"
   ],
   [
    "Discovery",
    "Custom columns",
    "Expose scheduling placement in two columns.",
    "kubectl get pods -o custom-columns=NAME:.metadata.name,NODE:.spec.nodeName"
   ],
   [
    "Discovery",
    "Extract images",
    "Read configured image references.",
    "kubectl get deployment web -o jsonpath='{.spec.template.spec.containers[*].image}'"
   ],
   [
    "Diagnostics",
    "Pod events",
    "Review scheduling and image pull failures.",
    "kubectl describe pod \"$POD\""
   ],
   [
    "Diagnostics",
    "Latest events",
    "Read events in creation order.",
    "kubectl get events --sort-by=.metadata.creationTimestamp"
   ],
   [
    "Diagnostics",
    "Container logs",
    "Choose the correct container in a multi-container pod.",
    "kubectl logs \"$POD\" -c app --tail=100"
   ],
   [
    "Diagnostics",
    "Previous crash",
    "Read retained output from the previous terminated container.",
    "kubectl logs \"$POD\" -c app --previous"
   ],
   [
    "Diagnostics",
    "Stream deployment logs",
    "Follow a selected replica from the last five minutes.",
    "kubectl logs -f deployment/web --since=5m"
   ],
   [
    "Diagnostics",
    "All containers",
    "Identify each source in a combined stream.",
    "kubectl logs -l app=web --all-containers=true --prefix=true"
   ],
   [
    "Diagnostics",
    "Pod usage",
    "Compare resource consumption with the metrics API.",
    "kubectl top pods --containers"
   ],
   [
    "Diagnostics",
    "Node usage",
    "Identify nodes with high memory usage.",
    "kubectl top nodes --sort-by=memory"
   ],
   [
    "Diagnostics",
    "Node conditions",
    "Review resource pressure and allocation.",
    "kubectl describe node \"$NODE\""
   ],
   [
    "Diagnostics",
    "Exit reasons",
    "Distinguish out-of-memory terminations from application errors.",
    "kubectl get pod \"$POD\" -o jsonpath='{.status.containerStatuses[*].lastState.terminated.reason}'"
   ],
   [
    "Manifest tools",
    "Generate namespace",
    "Preview a namespace without persisting it.",
    "kubectl create namespace demo --dry-run=client -o yaml"
   ],
   [
    "Manifest tools",
    "Generate pod",
    "Build a standalone test manifest.",
    "kubectl run preview --image=nginx:alpine --restart=Never --dry-run=client -o yaml"
   ],
   [
    "Manifest tools",
    "Generate deployment",
    "Create a three-replica template.",
    "kubectl create deployment web --image=nginx:alpine --replicas=3 --dry-run=client -o yaml"
   ],
   [
    "Manifest tools",
    "Generate service",
    "Map a service port to an application port.",
    "kubectl create service clusterip web --tcp=80:8080 --dry-run=client -o yaml"
   ],
   [
    "Manifest tools",
    "Generate settings",
    "Preview non-sensitive configuration.",
    "kubectl create configmap prefs --from-literal=MODE=dev --dry-run=client -o yaml"
   ],
   [
    "Manifest tools",
    "Generate job",
    "Preview a single-run task.",
    "kubectl create job once --image=busybox --dry-run=client -o yaml -- echo ready"
   ],
   [
    "Manifest tools",
    "Generate schedule",
    "Preview an hourly task.",
    "kubectl create cronjob tick --image=busybox --schedule=\"0 * * * *\" --dry-run=client -o yaml -- date"
   ],
   [
    "Manifest tools",
    "Explain probes",
    "Learn which fields control traffic readiness.",
    "kubectl explain pod.spec.containers.readinessProbe"
   ],
   [
    "Manifest tools",
    "Validate remotely",
    "Run admission and schema validation without saving.",
    "kubectl apply -f app.yaml --dry-run=server"
   ],
   [
    "Manifest tools",
    "Compare desired state",
    "Exit code one indicates a difference.",
    "kubectl diff -f app.yaml"
   ],
   [
    "Rollouts",
    "Apply manifest",
    "Create or update the reviewed resources in your development namespace.",
    "kubectl apply -f app.yaml -n demo"
   ],
   [
    "Rollouts",
    "Observe rollout",
    "Bound the wait for healthy replicas.",
    "kubectl rollout status deployment/web --timeout=120s"
   ],
   [
    "Rollouts",
    "Revision history",
    "Locate the last working revision.",
    "kubectl rollout history deployment/web"
   ],
   [
    "Rollouts",
    "Revision details",
    "Check the exact pod template before a rollback.",
    "kubectl rollout history deployment/web --revision=2"
   ],
   [
    "Rollouts",
    "Image preview",
    "Validate an image change without persisting it.",
    "kubectl set image deployment/web web=nginx:alpine --dry-run=server -o yaml"
   ],
   [
    "Rollouts",
    "Scale replicas",
    "Change desired capacity and check whether an autoscaler will override it.",
    "kubectl scale deployment/web --replicas=3 -n demo"
   ],
   [
    "Rollouts",
    "Restart deployment",
    "Replace pods gradually after a configuration update.",
    "kubectl rollout restart deployment/web -n demo"
   ],
   [
    "Rollouts",
    "Pause updates",
    "Temporarily suspend propagation of template changes.",
    "kubectl rollout pause deployment/web -n demo"
   ],
   [
    "Rollouts",
    "Resume updates",
    "Release pending deployment changes.",
    "kubectl rollout resume deployment/web -n demo"
   ],
   [
    "Rollouts",
    "Rollback preview",
    "Check a prior revision before applying a rollback.",
    "kubectl rollout undo deployment/web --to-revision=2 --dry-run=server"
   ],
   [
    "Workloads",
    "ReplicaSets",
    "Compare desired and ready replicas.",
    "kubectl get replicasets"
   ],
   [
    "Workloads",
    "Stateful apps",
    "Review ordered workloads and their readiness.",
    "kubectl get statefulsets"
   ],
   [
    "Workloads",
    "Node agents",
    "Check expected versus scheduled node agents.",
    "kubectl get daemonsets -A"
   ],
   [
    "Workloads",
    "Batch results",
    "Compare completions with desired job counts.",
    "kubectl get jobs"
   ],
   [
    "Workloads",
    "Job output",
    "Read the completed task output.",
    "kubectl logs job/once"
   ],
   [
    "Workloads",
    "Schedules",
    "Check suspended state and last schedule time.",
    "kubectl get cronjobs"
   ],
   [
    "Workloads",
    "Autoscalers",
    "Review target metrics and replica bounds.",
    "kubectl get hpa"
   ],
   [
    "Workloads",
    "Disruption budgets",
    "Check allowed voluntary disruptions before maintenance.",
    "kubectl get pdb"
   ],
   [
    "Workloads",
    "Wait for readiness",
    "Block automation until selected pods report readiness.",
    "kubectl wait --for=condition=Ready pod -l app=web --timeout=90s"
   ],
   [
    "Workloads",
    "Wait for completion",
    "Fail the wait if the job misses its deadline.",
    "kubectl wait --for=condition=complete job/once --timeout=5m"
   ],
   [
    "Networking",
    "Service types",
    "Compare internal and external frontends.",
    "kubectl get services -o wide"
   ],
   [
    "Networking",
    "Service routing",
    "Match port mappings with selected endpoints.",
    "kubectl describe service web"
   ],
   [
    "Networking",
    "Endpoint slices",
    "Inspect backends for a particular service.",
    "kubectl get endpointslices -l kubernetes.io/service-name=web"
   ],
   [
    "Networking",
    "Ingress hosts",
    "Check configured hostnames and load balancer addresses.",
    "kubectl get ingress"
   ],
   [
    "Networking",
    "Ingress controllers",
    "Identify the controller class for ingress rules.",
    "kubectl get ingressclass"
   ],
   [
    "Networking",
    "Network policies",
    "Review policies in a specific namespace.",
    "kubectl get networkpolicy -n demo"
   ],
   [
    "Networking",
    "Local preview",
    "Temporarily reach your own service from localhost.",
    "kubectl port-forward --address localhost service/web 8080:80"
   ],
   [
    "Networking",
    "Pod addresses",
    "Compare addresses with the service endpoints.",
    "kubectl get pods -o wide -l app=api"
   ],
   [
    "Networking",
    "Service selector",
    "Check which labels the service matches.",
    "kubectl get svc web -o jsonpath='{.spec.selector}'"
   ],
   [
    "Networking",
    "Named ports",
    "Find the target port name or number expected on pods.",
    "kubectl get svc web -o jsonpath='{.spec.ports[*].targetPort}'"
   ],
   [
    "Storage and policy",
    "Claims",
    "Identify pending volume requests.",
    "kubectl get pvc"
   ],
   [
    "Storage and policy",
    "Persistent volumes",
    "Check claim references and reclaim policies.",
    "kubectl get pv"
   ],
   [
    "Storage and policy",
    "Storage classes",
    "Review available provisioners and defaults.",
    "kubectl get storageclass"
   ],
   [
    "Storage and policy",
    "Claim details",
    "Find volume binding errors in events.",
    "kubectl describe pvc data"
   ],
   [
    "Storage and policy",
    "Volume attachments",
    "Review the node for each attached disk.",
    "kubectl get volumeattachments"
   ],
   [
    "Storage and policy",
    "Configuration objects",
    "List configuration names and key counts.",
    "kubectl get configmaps"
   ],
   [
    "Storage and policy",
    "Mounted volumes",
    "Match declared volumes to container mounts.",
    "kubectl get pod \"$POD\" -o jsonpath='{.spec.volumes[*].name}'"
   ],
   [
    "Storage and policy",
    "Resource quotas",
    "Review used and hard limits in this namespace.",
    "kubectl describe resourcequota"
   ],
   [
    "Storage and policy",
    "Default limits",
    "Find admission-time resource defaults.",
    "kubectl describe limitrange"
   ],
   [
    "Storage and policy",
    "Service accounts",
    "Identify available workload identities.",
    "kubectl get serviceaccounts"
   ],
   [
    "Operations",
    "Watch replicas",
    "Observe ready counts until interrupted.",
    "kubectl get deployment web -w"
   ],
   [
    "Operations",
    "Watch changes",
    "Skip the initial list when observing new events.",
    "kubectl get pods --watch-only"
   ],
   [
    "Operations",
    "Render Kustomize",
    "Review the local overlay before sending to the API.",
    "kubectl kustomize overlays/dev"
   ],
   [
    "Operations",
    "List custom definitions",
    "Verify an operator registered its APIs.",
    "kubectl get crd"
   ],
   [
    "Operations",
    "Node labels",
    "Check workload placement across failure domains.",
    "kubectl get nodes -L topology.kubernetes.io/zone"
   ],
   [
    "Operations",
    "Node taints",
    "Investigate unexpected scheduling restrictions.",
    "kubectl get node \"$NODE\" -o jsonpath='{.spec.taints}'"
   ],
   [
    "Operations",
    "Availability",
    "Wait for the minimum deployment availability condition.",
    "kubectl wait --for=condition=Available deployment/web --timeout=2m"
   ],
   [
    "Operations",
    "Ownership",
    "Find the controller that will recreate the pod.",
    "kubectl get pod \"$POD\" -o jsonpath='{.metadata.ownerReferences[*].name}'"
   ],
   [
    "Operations",
    "Patch preview",
    "Validate a partial change.",
    "kubectl patch deployment web --type=merge -p '{\"spec\":{\"replicas\":2}}' --dry-run=server"
   ],
   [
    "Operations",
    "Add label preview",
    "Inspect a new label before changing selector membership.",
    "kubectl label pod \"$POD\" team=ops --dry-run=client -o yaml"
   ],
   [
    "Operations",
    "Annotation preview",
    "Attach release information without changing selectors.",
    "kubectl annotate deployment web build=42 --dry-run=client -o yaml"
   ],
   [
    "Operations",
    "Resource preview",
    "Review scheduling requests.",
    "kubectl set resources deployment web --requests=cpu=100m,memory=128Mi --dry-run=client -o yaml"
   ],
   [
    "Operations",
    "Environment preview",
    "Review a non-sensitive environment change.",
    "kubectl set env deployment/web MODE=demo --dry-run=client -o yaml"
   ],
   [
    "Operations",
    "Read rollout strategy",
    "Check surge and unavailability options.",
    "kubectl explain deployment.spec.strategy.rollingUpdate"
   ],
   [
    "Common mistakes",
    "Partial inventory",
    "The all alias omits many resource types.",
    "kubectl api-resources --verbs=list --namespaced -o name"
   ],
   [
    "Common mistakes",
    "Wrong namespace",
    "Specify the namespace if an expected deployment is missing.",
    "kubectl get deployment web -n demo"
   ],
   [
    "Common mistakes",
    "Unbounded wait",
    "Limit an API request during connectivity problems.",
    "kubectl get pods --request-timeout=10s"
   ],
   [
    "Common mistakes",
    "Confusing ready with running",
    "Running containers can still fail readiness checks.",
    "kubectl get pod \"$POD\" -o jsonpath='{.status.containerStatuses[*].ready}'"
   ],
   [
    "Common mistakes",
    "Ignoring init containers",
    "Read a failing init container before investigating the app.",
    "kubectl logs \"$POD\" -c setup"
   ],
   [
    "Common mistakes",
    "Missing field path",
    "Deployment containers live inside the pod template.",
    "kubectl explain deployment.spec.template.spec.containers"
   ]
  ]
 },
 "linux": {
  "name": "Linux",
  "icon": "linux",
  "v": "GNU/Linux",
  "url": "man7.org/linux/man-pages/",
  "desc": "Inspect a Linux workstation or server. Examples assume GNU tools and systemd where indicated. Use a scratch directory for file exercises.",
  "cards": [
   [
    "Files",
    "Working path",
    "Resolve directory symlinks to the physical path.",
    "pwd -P"
   ],
   [
    "Files",
    "Hidden entries",
    "Include dotfiles and permission bits.",
    "ls -la"
   ],
   [
    "Files",
    "Recent files",
    "Order entries by modification time.",
    "ls -lt"
   ],
   [
    "Files",
    "File details",
    "Read ownership, timestamps and inode metadata.",
    "stat notes.txt"
   ],
   [
    "Files",
    "Detect format",
    "Inspect contents instead of guessing from extensions.",
    "file report.dat"
   ],
   [
    "Files",
    "Resolve links",
    "Find the final path of a symbolic link.",
    "readlink -f current"
   ],
   [
    "Files",
    "Create hierarchy",
    "Create parent directories as needed.",
    "mkdir -p demo/logs"
   ],
   [
    "Files",
    "Copy safely",
    "Ask before replacing an existing destination.",
    "cp -i notes.txt backup.txt"
   ],
   [
    "Files",
    "Rename file",
    "Prompt before overwriting a target.",
    "mv -i draft.txt final.txt"
   ],
   [
    "Files",
    "Symbolic link",
    "Use a relative target resolved from the link directory.",
    "ln -s releases/v1 current"
   ],
   [
    "Search",
    "Find text files",
    "Quote globs so find performs matching.",
    "find . -type f -name '*.txt'"
   ],
   [
    "Search",
    "Large files",
    "Locate large regular files below the working path.",
    "find . -type f -size +100M"
   ],
   [
    "Search",
    "Recent edits",
    "Review files touched in the last half hour.",
    "find . -type f -mmin -30"
   ],
   [
    "Search",
    "Empty directories",
    "Locate unpopulated folders without changing them.",
    "find . -type d -empty"
   ],
   [
    "Search",
    "Shallow search",
    "Restrict traversal to two levels.",
    "find . -maxdepth 2 -type d"
   ],
   [
    "Search",
    "Literal text",
    "Treat punctuation as ordinary text.",
    "grep -Fn 'a.b' app.log"
   ],
   [
    "Search",
    "Context lines",
    "Include two lines around matches.",
    "grep -C 2 ERROR app.log"
   ],
   [
    "Search",
    "Recursive search",
    "Limit matches to Python files.",
    "grep -rn --include='*.py' 'TODO' src"
   ],
   [
    "Search",
    "Count matches",
    "Count matching lines rather than occurrences.",
    "grep -c WARN app.log"
   ],
   [
    "Search",
    "Matching names",
    "Print filenames without displaying matching data.",
    "grep -l ERROR *.log"
   ],
   [
    "Text tools",
    "Read in pages",
    "Use slash to search and q to quit.",
    "less -N app.log"
   ],
   [
    "Text tools",
    "Opening lines",
    "Preview a file header.",
    "head -n 20 data.csv"
   ],
   [
    "Text tools",
    "Follow rotation",
    "Keep following the filename after rotation.",
    "tail -F app.log"
   ],
   [
    "Text tools",
    "Line count",
    "Count newline characters in the input.",
    "wc -l notes.txt"
   ],
   [
    "Text tools",
    "Numeric sort",
    "Order numeric lines from largest to smallest.",
    "sort -nr scores.txt"
   ],
   [
    "Text tools",
    "Unique counts",
    "Group adjacent identical lines after sorting.",
    "sort names.txt | uniq -c"
   ],
   [
    "Text tools",
    "Extract fields",
    "Read the first colon-delimited field.",
    "cut -d: -f1 /etc/passwd"
   ],
   [
    "Text tools",
    "Transform case",
    "Convert input to uppercase.",
    "tr '[:lower:]' '[:upper:]' < tags.txt"
   ],
   [
    "Text tools",
    "Print range",
    "Show only the requested line range.",
    "sed -n '10,20p' app.log"
   ],
   [
    "Text tools",
    "Aggregate values",
    "Sum the second whitespace-delimited column.",
    "awk '{sum+=$2} END{print sum}' totals.txt"
   ],
   [
    "Processes",
    "Busy processes",
    "Rank processes by reported CPU use.",
    "ps -eo pid,comm,%cpu --sort=-%cpu | head"
   ],
   [
    "Processes",
    "Live monitor",
    "Press M to sort by memory and q to exit.",
    "top"
   ],
   [
    "Processes",
    "Process tree",
    "Show parent and child process identifiers.",
    "pstree -p"
   ],
   [
    "Processes",
    "Find a process",
    "Match the exact process name.",
    "pgrep -a -x nginx"
   ],
   [
    "Processes",
    "Process age",
    "Find how long a selected process has run.",
    "ps -p \"$PID\" -o etime,cmd"
   ],
   [
    "Processes",
    "Open files",
    "Inspect descriptors for a process you own.",
    "lsof -p \"$PID\""
   ],
   [
    "Processes",
    "Process limits",
    "Check inherited resource constraints.",
    "cat /proc/self/limits"
   ],
   [
    "Processes",
    "Lower priority",
    "Run a compression job with reduced scheduling priority.",
    "nice -n 10 gzip -c data.csv > demo.csv.gz"
   ],
   [
    "Processes",
    "Time a command",
    "Compare elapsed time with user and system CPU.",
    "time sort data.txt > /dev/null"
   ],
   [
    "Processes",
    "Memory map",
    "Review virtual mappings for a local process.",
    "pmap -x \"$PID\""
   ],
   [
    "System health",
    "Kernel release",
    "Identify the running kernel.",
    "uname -r"
   ],
   [
    "System health",
    "Distribution",
    "Read distribution identifiers.",
    "cat /etc/os-release"
   ],
   [
    "System health",
    "CPU topology",
    "Compare logical CPUs with physical cores.",
    "lscpu"
   ],
   [
    "System health",
    "Memory pressure",
    "Check available memory rather than only unused memory.",
    "free -h"
   ],
   [
    "System health",
    "Load averages",
    "Read the one, five and fifteen minute load averages.",
    "uptime"
   ],
   [
    "System health",
    "Sampling",
    "Collect five snapshots of CPU and memory activity.",
    "vmstat 1 5"
   ],
   [
    "System health",
    "Boot time",
    "Find when the current system booted.",
    "uptime -s"
   ],
   [
    "System health",
    "Clock settings",
    "Verify timezone and synchronization state.",
    "timedatectl status"
   ],
   [
    "System health",
    "Environment locale",
    "Check language and character encoding.",
    "locale"
   ],
   [
    "System health",
    "Processor count",
    "Find processors available to the current process.",
    "nproc"
   ],
   [
    "Storage",
    "Filesystem capacity",
    "Compare usage and filesystem types.",
    "df -hT"
   ],
   [
    "Storage",
    "Inode pressure",
    "Investigate full filesystems with free bytes.",
    "df -i"
   ],
   [
    "Storage",
    "Directory sizes",
    "Compare immediate subdirectories.",
    "du -h --max-depth=1 ."
   ],
   [
    "Storage",
    "Block devices",
    "Map device names to filesystems and mounts.",
    "lsblk -f"
   ],
   [
    "Storage",
    "Mount lookup",
    "Identify the filesystem containing a path.",
    "findmnt -T /var/log"
   ],
   [
    "Storage",
    "Swap devices",
    "Check active swap areas.",
    "swapon --show"
   ],
   [
    "Storage",
    "Archive project",
    "Create a compressed archive outside its input folder.",
    "tar -czf project.tar.gz project/"
   ],
   [
    "Storage",
    "Review archive",
    "Inspect paths before extraction.",
    "tar -tzf project.tar.gz"
   ],
   [
    "Storage",
    "Restore trusted archive",
    "Use an existing empty folder and keep existing files.",
    "tar -xzkf project.tar.gz -C restore/"
   ],
   [
    "Storage",
    "Compression check",
    "Test compressed data without writing a new file.",
    "gzip -t data.gz"
   ],
   [
    "Services",
    "Service health",
    "Read the service state and recent output.",
    "systemctl status nginx"
   ],
   [
    "Services",
    "Failed units",
    "Check for startup failures.",
    "systemctl --failed"
   ],
   [
    "Services",
    "Boot enablement",
    "Check startup policy separately from current state.",
    "systemctl is-enabled nginx"
   ],
   [
    "Services",
    "Active test",
    "Use exit status in monitoring scripts.",
    "systemctl is-active nginx"
   ],
   [
    "Services",
    "Unit definition",
    "Review vendor unit files and local overrides.",
    "systemctl cat nginx"
   ],
   [
    "Services",
    "Scheduled timers",
    "Check last and next activation times.",
    "systemctl list-timers --all"
   ],
   [
    "Services",
    "Current boot logs",
    "View errors recorded since startup.",
    "journalctl -b -p err"
   ],
   [
    "Services",
    "Service logs",
    "Limit output to one service and time window.",
    "journalctl -u nginx --since '1 hour ago'"
   ],
   [
    "Services",
    "Kernel logs",
    "Inspect hardware messages from this boot.",
    "journalctl -k -b"
   ],
   [
    "Services",
    "Journal capacity",
    "Check space used by persistent logs.",
    "journalctl --disk-usage"
   ],
   [
    "Connectivity",
    "Local addresses",
    "Display interface state and addresses concisely.",
    "ip -br address"
   ],
   [
    "Connectivity",
    "Route selection",
    "Ask the local kernel which path it would choose.",
    "ip route get 192.0.2.1"
   ],
   [
    "Connectivity",
    "Default gateway",
    "Review default routes and metrics.",
    "ip route show default"
   ],
   [
    "Connectivity",
    "Link counters",
    "Inspect dropped packets and errors.",
    "ip -s link"
   ],
   [
    "Connectivity",
    "Resolver status",
    "Check DNS servers on systems using systemd-resolved.",
    "resolvectl status"
   ],
   [
    "Connectivity",
    "Name service lookup",
    "Test the configured name service stack.",
    "getent hosts localhost"
   ],
   [
    "Connectivity",
    "Local sockets",
    "Review local connection totals.",
    "ss -s"
   ],
   [
    "Connectivity",
    "Loopback test",
    "Test the local IP stack with a bounded count.",
    "ping -c 3 127.0.0.1"
   ],
   [
    "Connectivity",
    "Local HTTP response",
    "Review headers from a local development server.",
    "curl -I http://localhost:8080/"
   ],
   [
    "Connectivity",
    "Host identity",
    "Check configured hostname and operating system details.",
    "hostnamectl"
   ],
   [
    "Permissions",
    "User identity",
    "Display user and group IDs.",
    "id"
   ],
   [
    "Permissions",
    "Group names",
    "List supplementary memberships.",
    "groups"
   ],
   [
    "Permissions",
    "Default mask",
    "Review permissions allowed for new files.",
    "umask -S"
   ],
   [
    "Permissions",
    "Private file",
    "Restrict read and write access to the owner.",
    "chmod 600 private.txt"
   ],
   [
    "Permissions",
    "Executable script",
    "Add owner execution without replacing other bits.",
    "chmod u+x run.sh"
   ],
   [
    "Permissions",
    "Inspect ACL",
    "Check access entries beyond standard mode bits.",
    "getfacl notes.txt"
   ],
   [
    "Permissions",
    "Parent permissions",
    "Inspect traversal permissions on every component.",
    "namei -l ./demo/logs/app.log"
   ],
   [
    "Permissions",
    "Program location",
    "Identify the selected executable.",
    "command -v python3"
   ],
   [
    "Permissions",
    "Manual section",
    "Open the file format manual rather than the command page.",
    "man 5 passwd"
   ],
   [
    "Permissions",
    "Package owner",
    "Find the owning package on Debian systems where that path is recorded.",
    "dpkg -S /usr/bin/ls"
   ],
   [
    "Permissions",
    "Installed package",
    "Check the installed version on RPM systems.",
    "rpm -q bash"
   ],
   [
    "Permissions",
    "Temporary folder",
    "Create an unpredictable private working directory.",
    "mktemp -d"
   ],
   [
    "Permissions",
    "Current sessions",
    "Review users signed into the local machine.",
    "who"
   ],
   [
    "Permissions",
    "Session details",
    "Identify the terminal device attached to standard input.",
    "tty"
   ],
   [
    "Common mistakes",
    "Spaces in filenames",
    "Pass filenames directly rather than splitting command output.",
    "find . -name '*.log' -exec wc -l {} +"
   ],
   [
    "Common mistakes",
    "Leading dash",
    "End option parsing before a dash-prefixed path.",
    "cat -- -report"
   ],
   [
    "Common mistakes",
    "Linked directory size",
    "Follow a symlink intentionally when measuring its target.",
    "du -shL current"
   ],
   [
    "Common mistakes",
    "Locale sort",
    "Choose byte order for reproducible machine output.",
    "LC_ALL=C sort tags.txt"
   ],
   [
    "Common mistakes",
    "Character length",
    "Count characters rather than bytes under the active locale.",
    "wc -m < notes.txt"
   ],
   [
    "Common mistakes",
    "Unlinked files",
    "Open handles can retain space after a path disappears.",
    "lsof +L1"
   ]
  ]
 },
 "bash": {
  "name": "Bash",
  "icon": "gnubash",
  "v": "Bash 5 · GNU tools",
  "url": "www.gnu.org/software/bash/manual/",
  "desc": "Write scripts, handle filenames safely and automate everyday tasks. Run file examples in a scratch directory.",
  "cards": [
   [
    "Shell basics",
    "Script interpreter",
    "Put this on the first line of a Bash script.",
    "#!/usr/bin/env bash"
   ],
   [
    "Shell basics",
    "Shell version",
    "Confirm Bash features before using modern syntax.",
    "printf '%s\\n' \"$BASH_VERSION\""
   ],
   [
    "Shell basics",
    "Assignment",
    "No spaces are allowed around the assignment operator.",
    "name='Ada Lee'"
   ],
   [
    "Shell basics",
    "Export variable",
    "Make a setting available to child processes.",
    "export APP_MODE=dev"
   ],
   [
    "Shell basics",
    "Command scope",
    "Override the environment for one command.",
    "LANG=C date"
   ],
   [
    "Shell basics",
    "Immutable variable",
    "Prevent accidental reassignment for this shell.",
    "readonly LIMIT=50"
   ],
   [
    "Shell basics",
    "Formatted output",
    "Pad the numeric field to four digits.",
    "printf '%s: %04d\\n' order 7"
   ],
   [
    "Shell basics",
    "Read a line",
    "Preserve backslashes and surrounding spaces.",
    "IFS= read -r line"
   ],
   [
    "Shell basics",
    "Capture output",
    "Command substitution strips trailing newlines.",
    "today=$(date +%F)"
   ],
   [
    "Shell basics",
    "Last status",
    "Read the exit code immediately after the target command.",
    "printf '%d\\n' \"$?\""
   ],
   [
    "Parameters",
    "Default value",
    "Substitute a fallback for missing or empty values.",
    "echo \"${PORT:-8080}\""
   ],
   [
    "Parameters",
    "Assign fallback",
    "Set the variable only when absent or empty.",
    ": \"${MODE:=dev}\""
   ],
   [
    "Parameters",
    "Require setting",
    "Stop a noninteractive script when a required value is missing.",
    ": \"${ROOT:?Set ROOT first}\""
   ],
   [
    "Parameters",
    "Alternate text",
    "Emit a label only when the variable has content.",
    "echo \"${DEBUG:+enabled}\""
   ],
   [
    "Parameters",
    "String length",
    "Count characters in a string.",
    "value=hello; echo \"${#value}\""
   ],
   [
    "Parameters",
    "Take substring",
    "Start at offset three and keep three characters.",
    "id=INV123; echo \"${id:3:3}\""
   ],
   [
    "Parameters",
    "Filename only",
    "Remove the longest slash-terminated prefix.",
    "p=/tmp/data.csv; echo \"${p##*/}\""
   ],
   [
    "Parameters",
    "File stem",
    "Remove the shortest extension suffix.",
    "f=demo.tar.gz; echo \"${f%.*}\""
   ],
   [
    "Parameters",
    "Replace spaces",
    "Replace every literal space.",
    "s='a b c'; echo \"${s// /_}\""
   ],
   [
    "Parameters",
    "Uppercase",
    "Convert all letters using Bash case modification.",
    "s=hello; echo \"${s^^}\""
   ],
   [
    "Parameters",
    "Lowercase",
    "Normalize a label for comparison.",
    "s=INFO; echo \"${s,,}\""
   ],
   [
    "Parameters",
    "Remove prefix",
    "Strip one leading version marker.",
    "v=v1.2; echo \"${v#v}\""
   ],
   [
    "Parameters",
    "Directory name",
    "Remove the last path component.",
    "p=/opt/bin/app; echo \"${p%/*}\""
   ],
   [
    "Parameters",
    "Trailing characters",
    "Keep the space before a negative offset.",
    "x=abcdef; echo \"${x: -2}\""
   ],
   [
    "Parameters",
    "Quote for reuse",
    "Display a shell-escaped representation.",
    "printf '%q\\n' 'two words'"
   ],
   [
    "Conditions",
    "Regular file",
    "Check the target exists and is a regular file.",
    "[[ -f \"$file\" ]] && echo file"
   ],
   [
    "Conditions",
    "Directory guard",
    "Identify an absent directory.",
    "[[ -d \"$dir\" ]] || echo missing"
   ],
   [
    "Conditions",
    "Nonempty file",
    "Check for a positive byte size.",
    "[[ -s \"$file\" ]] && echo populated"
   ],
   [
    "Conditions",
    "Readable path",
    "Test read permission for the current user.",
    "[[ -r \"$path\" ]] && echo readable"
   ],
   [
    "Conditions",
    "Newer artifact",
    "Compare modification times.",
    "[[ src.c -nt app ]] && echo rebuild"
   ],
   [
    "Conditions",
    "Unset variable",
    "Distinguish unset from an empty value.",
    "[[ -v PORT ]] && echo defined"
   ],
   [
    "Conditions",
    "String equality",
    "Compare a literal string.",
    "[[ \"$mode\" == \"test\" ]] && echo testing"
   ],
   [
    "Conditions",
    "Pattern test",
    "Leave the pattern unquoted for wildcard matching.",
    "[[ $file == *.csv ]] && echo CSV"
   ],
   [
    "Conditions",
    "Regular expression",
    "Match a complete sequence of digits.",
    "[[ $id =~ ^[0-9]+$ ]] && echo numeric"
   ],
   [
    "Conditions",
    "Capture group",
    "Extract the captured major version.",
    "if [[ $tag =~ ^v([0-9]+) ]]; then echo \"${BASH_REMATCH[1]}\"; fi"
   ],
   [
    "Conditions",
    "Numeric comparison",
    "Use arithmetic for numeric comparisons.",
    "(( count >= 10 )) && echo full"
   ],
   [
    "Conditions",
    "Combined guard",
    "Require both conditions before writing.",
    "[[ -f $f && -w $f ]] && echo writable"
   ],
   [
    "Conditions",
    "Negated command",
    "Handle command lookup failure.",
    "if ! command -v git >/dev/null; then echo missing; fi"
   ],
   [
    "Conditions",
    "Multiple branches",
    "Choose one of three numeric cases.",
    "if (( n<0 )); then echo negative; elif (( n==0 )); then echo zero; else echo positive; fi"
   ],
   [
    "Conditions",
    "Case patterns",
    "Group alternative suffixes into one branch.",
    "case \"$file\" in *.jpg|*.png) echo image;; *) echo other;; esac"
   ],
   [
    "Loops",
    "Literal iteration",
    "Visit a fixed list in order.",
    "for city in Pune Goa Delhi; do echo \"$city\"; done"
   ],
   [
    "Loops",
    "Number range",
    "Expand a literal inclusive range.",
    "for n in {1..5}; do echo \"$n\"; done"
   ],
   [
    "Loops",
    "Stepped range",
    "Use a step to skip alternating values.",
    "printf '%s\\n' {0..10..2}"
   ],
   [
    "Loops",
    "Dynamic range",
    "Use an arithmetic loop for variable bounds.",
    "for ((i=0;i<limit;i++)); do echo \"$i\"; done"
   ],
   [
    "Loops",
    "Countdown",
    "Update the condition on every iteration.",
    "n=3; while ((n>0)); do echo \"$n\"; n=$((n-1)); done"
   ],
   [
    "Loops",
    "Until loop",
    "Stop when a condition becomes true.",
    "n=0; until ((n==3)); do n=$((n+1)); done"
   ],
   [
    "Loops",
    "Skip blanks",
    "Skip empty lines before processing.",
    "while IFS= read -r s; do [[ -n $s ]] || continue; echo \"$s\"; done < names.txt"
   ],
   [
    "Loops",
    "Stop early",
    "Leave the loop at the first match.",
    "for x in a b c; do [[ $x == b ]] && break; echo \"$x\"; done"
   ],
   [
    "Loops",
    "File loop",
    "Check for an unmatched literal pattern.",
    "for f in ./*.txt; do [[ -f $f ]] && printf '%s\\n' \"$f\"; done"
   ],
   [
    "Loops",
    "Arguments loop",
    "Visit positional arguments without splitting values.",
    "for arg; do printf '<%s>\\n' \"$arg\"; done"
   ],
   [
    "Arrays",
    "Indexed array",
    "Store multiple strings including whitespace.",
    "cities=(\"New York\" Pune)"
   ],
   [
    "Arrays",
    "Read element",
    "Bash array indexes begin at zero.",
    "cities=(A B); echo \"${cities[1]}\""
   ],
   [
    "Arrays",
    "Append item",
    "Add an item while preserving existing values.",
    "cities+=(\"New Delhi\")"
   ],
   [
    "Arrays",
    "Element count",
    "Count populated elements.",
    "echo \"${#cities[@]}\""
   ],
   [
    "Arrays",
    "Array slice",
    "Select two elements starting at index one.",
    "printf '%s\\n' \"${cities[@]:1:2}\""
   ],
   [
    "Arrays",
    "Defined indexes",
    "Find indexes even when some entries are missing.",
    "printf '%s\\n' \"${!cities[@]}\""
   ],
   [
    "Arrays",
    "Associative array",
    "Map string keys to telephone prefixes.",
    "declare -A codes=([IN]=91 [US]=1)"
   ],
   [
    "Arrays",
    "Lookup with fallback",
    "Handle an absent key.",
    "declare -A codes=([IN]=91); echo \"${codes[FR]:-unknown}\""
   ],
   [
    "Arrays",
    "Read lines",
    "Read one array element per line and drop newlines.",
    "mapfile -t lines < input.txt"
   ],
   [
    "Arrays",
    "Split fields",
    "Split a simple delimiter-separated value.",
    "IFS=: read -r -a fields <<< 'a:b:c'"
   ],
   [
    "Functions",
    "Named function",
    "Pass an argument to a reusable function.",
    "greet() { printf 'Hello %s\\n' \"$1\"; }; greet Ada"
   ],
   [
    "Functions",
    "Local scope",
    "Keep internal variable names scoped to the function.",
    "show() { local msg=ready; echo \"$msg\"; }"
   ],
   [
    "Functions",
    "Argument count",
    "Check the number of positional arguments.",
    "echo \"$#\""
   ],
   [
    "Functions",
    "Script name",
    "Generate a usage message.",
    "printf 'Usage: %s FILE\\n' \"$0\""
   ],
   [
    "Functions",
    "Consume argument",
    "Remove the first positional argument only when present.",
    "if (( $# )); then first=$1; shift; fi"
   ],
   [
    "Functions",
    "Return status",
    "Use the final test as a function exit status.",
    "is_even() { (( $1 % 2 == 0 )); }"
   ],
   [
    "Functions",
    "Return text",
    "Capture printed output rather than using return for data.",
    "square() { echo \"$(($1*$1))\"; }; n=$(square 5)"
   ],
   [
    "Functions",
    "Parse flags",
    "Handle a switch and an option requiring a value.",
    "while getopts 'vn:' opt; do case $opt in v) verbose=1;; n) name=$OPTARG;; esac; done"
   ],
   [
    "Functions",
    "Load helpers",
    "Run a trusted file in the current shell.",
    "source ./helpers.sh"
   ],
   [
    "Functions",
    "Isolated directory",
    "A subshell leaves the calling directory unchanged.",
    "(cd ./src && pwd)"
   ],
   [
    "Redirection",
    "Append log",
    "Append without replacing earlier entries.",
    "date >> demo.log"
   ],
   [
    "Redirection",
    "Errors only",
    "Capture standard error separately.",
    "ls ./missing 2> errors.log"
   ],
   [
    "Redirection",
    "Merge streams",
    "Redirect stdout first and then duplicate that descriptor.",
    "ls . missing > combined.log 2>&1"
   ],
   [
    "Redirection",
    "Send diagnostic",
    "Keep diagnostic output out of a data pipeline.",
    "printf 'Invalid input\\n' >&2"
   ],
   [
    "Redirection",
    "Here string",
    "Feed a string with a trailing newline.",
    "wc -w <<< 'two words'"
   ],
   [
    "Redirection",
    "Literal heredoc",
    "Quote the delimiter to suppress expansion.",
    "cat <<'END'\nCost: $5\nEND"
   ],
   [
    "Redirection",
    "Process substitution",
    "Compare sorted streams without intermediate files.",
    "diff <(sort before.txt) <(sort after.txt)"
   ],
   [
    "Redirection",
    "Log and display",
    "Copy output to both the terminal and a log.",
    "date | tee -a demo.log"
   ],
   [
    "Redirection",
    "Background job",
    "Capture the PID before launching another job.",
    "sleep 1 & pid=$!; wait \"$pid\""
   ],
   [
    "Redirection",
    "Exit trap",
    "Run a final action when a script exits.",
    "trap 'echo Finished >&2' EXIT"
   ],
   [
    "Shortcuts",
    "Syntax check",
    "Parse a script without executing its commands.",
    "bash -n script.sh"
   ],
   [
    "Shortcuts",
    "Trace commands",
    "Trace expansions only on scripts without sensitive values.",
    "bash -x demo.sh"
   ],
   [
    "Shortcuts",
    "Search history",
    "Review recent commands locally.",
    "history 20"
   ],
   [
    "Shortcuts",
    "Previous directory",
    "Switch to the previous working directory.",
    "cd -"
   ],
   [
    "Shortcuts",
    "Directory stack",
    "Temporarily visit a directory and restore the stack.",
    "pushd /tmp; pwd; popd"
   ],
   [
    "Shortcuts",
    "Arithmetic expansion",
    "Bash integer division truncates the fraction.",
    "echo $((17 / 5))"
   ],
   [
    "Shortcuts",
    "Base conversion",
    "Interpret a hexadecimal literal in arithmetic context.",
    "echo $((16#FF))"
   ],
   [
    "Shortcuts",
    "List jobs",
    "Inspect background jobs in the current shell.",
    "jobs -l"
   ],
   [
    "Shortcuts",
    "Command resolution",
    "Identify builtins, functions and external executables.",
    "type -a printf"
   ],
   [
    "Shortcuts",
    "Null globs",
    "Count zero matches without leaving shell options changed.",
    "(shopt -s nullglob; files=(*.csv); echo \"${#files[@]}\")"
   ],
   [
    "Shortcuts",
    "Brace products",
    "Expand combinations without a nested loop.",
    "printf '%s\\n' {dev,prod}-{api,web}"
   ],
   [
    "Shortcuts",
    "Time formatting",
    "Format the current date with the Bash builtin.",
    "printf '%(%F)T\\n' -1"
   ],
   [
    "Shortcuts",
    "Safe increment",
    "Pre-increment avoids a zero result on the first positive increment.",
    "count=0; ((++count))"
   ],
   [
    "Shortcuts",
    "Pipeline codes",
    "Read individual pipeline statuses immediately.",
    "printf 'x\\n' | grep y; echo \"${PIPESTATUS[@]}\""
   ],
   [
    "Common mistakes",
    "Preserve argument boundaries",
    "Quote the argument list to retain spaces and empty strings.",
    "printf '%s\\n' \"$@\""
   ],
   [
    "Common mistakes",
    "Pipeline failures",
    "Report failures earlier in a pipeline when the final command succeeds.",
    "set -o pipefail"
   ],
   [
    "Common mistakes",
    "Literal user text",
    "Use a fixed format string for arbitrary input.",
    "printf '%s\\n' \"$message\""
   ],
   [
    "Common mistakes",
    "Decimal padding",
    "Override octal interpretation for zero-padded digits.",
    "n=08; echo $((10#$n))"
   ],
   [
    "Common mistakes",
    "Missing final newline",
    "Process an unterminated last line.",
    "while IFS= read -r x || [[ -n $x ]]; do printf '%s\\n' \"$x\"; done < input.txt"
   ],
   [
    "Common mistakes",
    "Subshell state",
    "Redirect the loop input to keep counter updates in the parent.",
    "n=0; while read -r x; do ((++n)); done < input.txt; echo \"$n\""
   ]
  ]
 }
}