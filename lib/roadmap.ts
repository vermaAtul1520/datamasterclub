// The learning path. Order matters: each stage leans on the one before it.
// `practice` = slugs from lib/catalog.ts, `notes` = topic to pre-select in the
// notes form, spelled as in the sheet. Leave it out if there is no PDF yet.

export type Stage = {
  id: string;
  title: string;
  why: string;
  topics: string[];
  build: string;
  ready: string;
  practice?: string[];
  notes?: string;
};

export const stages: Stage[] = [
  {
    id: "sql",
    title: "SQL",
    why: "Every data job uses it, and most interviews start with it.",
    topics: [
      "SELECT, WHERE, ORDER BY",
      "GROUP BY and HAVING",
      "Inner, left and self joins",
      "Subqueries and CTEs",
      "Window functions",
      "NULLs, duplicates and ties",
    ],
    build: "Take any public CSV, load it into a database and answer ten questions about it.",
    ready: "You can solve a medium question without looking up the syntax.",
    practice: ["total-spend-per-customer", "customers-with-no-orders", "top-earner-per-department"],
    notes: "Sql",
  },
  {
    id: "python",
    title: "Python for data",
    why: "The language that moves data between systems.",
    topics: [
      "Lists, dictionaries and functions",
      "Reading CSV, JSON and Parquet files",
      "Calling an API and handling errors",
      "pandas basics",
      "Virtual environments and Git",
    ],
    build: "Write a script that pulls data from a free API every day and saves it as clean files.",
    ready: "Your script handles a failed request without crashing or saving half a file.",
    practice: ["revenue-went-blank"],
    notes: "Python",
  },
  {
    id: "warehouse",
    title: "Data modelling and warehousing",
    why: "Good tables make every query after them simpler and cheaper.",
    topics: [
      "Fact and dimension tables",
      "Star schema",
      "Slowly changing dimensions",
      "Columnar storage",
      "Partitioning and clustering in BigQuery",
    ],
    build: "Design a star schema for an online shop and load it into BigQuery.",
    ready: "You can explain why a table is partitioned the way it is, and what a query on it costs.",
    practice: ["query-scans-the-whole-table", "design-copy-production-database"],
    notes: "GCP",
  },
  {
    id: "pipelines",
    title: "ETL and orchestration",
    why: "This is the daily work: data arriving on time, correct, every time.",
    topics: [
      "ETL and ELT",
      "Full and incremental loads",
      "Loads that are safe to re-run",
      "Airflow DAGs, retries and backfills",
      "Data quality checks and alerts",
    ],
    build: "Schedule your Python script in Airflow, load the warehouse and add three quality checks.",
    ready: "You can run yesterday’s load twice and get the same table.",
    practice: ["sales-doubled-overnight", "design-daily-shop-report", "remove-duplicate-events"],
    notes: "Data engineering tools",
  },
  {
    id: "spark",
    title: "Spark and Databricks",
    why: "For when the data no longer fits on one machine.",
    topics: [
      "DataFrames and lazy evaluation",
      "Partitions and shuffles",
      "Join strategies and data skew",
      "Reading the Spark UI",
      "Delta tables",
    ],
    build: "Rewrite one of your pipelines in PySpark and make its slowest stage faster.",
    ready: "You can look at a slow job and say which stage is the problem and why.",
    practice: ["one-spark-task-never-finishes"],
    notes: "PySpark",
  },
  {
    id: "streaming",
    title: "Streaming with Kafka",
    why: "Some decisions can’t wait for tonight’s batch.",
    topics: [
      "Topics, partitions and offsets",
      "Producers and consumer groups",
      "Delivery guarantees",
      "Late and out-of-order events",
      "Spark Structured Streaming",
    ],
    build: "Stream fake orders through Kafka and keep a live count of sales per minute.",
    ready: "You can explain what happens to messages when a consumer crashes.",
    practice: ["kafka-consumer-falling-behind", "design-live-delivery-map"],
  },
  {
    id: "cloud",
    title: "Cloud and production",
    why: "Where all of the above runs in real teams.",
    topics: [
      "Object storage and access control",
      "Managed Spark: Dataproc and EMR",
      "Docker basics",
      "CI/CD for pipelines",
      "Watching cost and failures",
    ],
    build: "Deploy one full pipeline to GCP or AWS and write a one-page README for it.",
    ready: "Someone else can read your README and run your project.",
    notes: "Aws",
  },
  {
    id: "ai",
    title: "AI for data engineers",
    why: "AI systems need clean, current data, and someone has to build that.",
    topics: [
      "How LLMs use context",
      "Embeddings and vector search",
      "Retrieval pipelines",
      "Agents and tool use",
      "Checking the quality of AI output",
    ],
    build: "Build a small assistant that answers questions from your own notes and shows its source.",
    ready: "You can explain where a wrong answer came from: the data, the retrieval or the model.",
    practice: ["assistant-quotes-old-policy", "design-company-docs-assistant"],
    notes: "AI",
  },
];

export const startPoints = [
  { id: "new", label: "I’m new to data", stage: "sql", note: "Start with SQL. No coding background needed." },
  { id: "analyst", label: "I know SQL", stage: "python", note: "Skim SQL to check for gaps, then start with Python." },
  {
    id: "engineer",
    label: "I already build pipelines",
    stage: "spark",
    note: "Use the first four stages for interview revision. Start with Spark.",
  },
] as const;

export type StartId = (typeof startPoints)[number]["id"];

export const totalTopics = stages.reduce((n, s) => n + s.topics.length, 0);
export const topicKey = (stageId: string, topic: string) => `${stageId}/${topic}`;
