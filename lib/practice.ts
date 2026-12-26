// SQL practice questions. Every question runs for real in the browser
// (SQLite, see public/sql/runner.js) and is checked by comparing the learner's
// result with the result of `solution`, so any correct query passes.
//
// To add one: append to `questions`. `slug` becomes the URL.

export type Level = "Easy" | "Medium" | "Hard";

export type Table = { name: string; columns: string[]; rows: (string | number | null)[][] };

export type Question = {
  slug: string;
  title: string;
  level: Level;
  skill: string;
  dataset: keyof typeof datasets;
  prompt: string;
  /** Exact output columns, in order. */
  returns: string[];
  /** True when row order is part of the answer. */
  ordered?: boolean;
  starter: string;
  hint: string;
  solution: string;
  why: string;
};

const shop: Table[] = [
  {
    name: "customers",
    columns: ["id", "name", "city"],
    rows: [
      [1, "Asha", "Pune"],
      [2, "Ravi", "Bengaluru"],
      [3, "Meera", "Delhi"],
      [4, "Imran", "Bengaluru"],
      [5, "Divya", "Chennai"],
    ],
  },
  {
    name: "orders",
    columns: ["id", "customer_id", "order_date", "amount", "status"],
    rows: [
      [101, 1, "2026-01-05", 400, "delivered"],
      [102, 2, "2026-01-09", 900, "delivered"],
      [103, 1, "2026-01-21", 350, "cancelled"],
      [104, 3, "2026-02-02", 1200, "delivered"],
      [105, 2, "2026-02-11", 500, "cancelled"],
      [106, 1, "2026-02-14", 300, "delivered"],
      [107, 4, "2026-02-20", 250, "delivered"],
      [108, 3, "2026-03-03", 150, "cancelled"],
      [109, 2, "2026-03-15", 700, "delivered"],
    ],
  },
];

const company: Table[] = [
  {
    name: "departments",
    columns: ["id", "name"],
    rows: [
      [1, "Data"],
      [2, "Product"],
      [3, "Finance"],
    ],
  },
  {
    name: "employees",
    columns: ["id", "name", "salary", "department_id", "manager_id"],
    rows: [
      [1, "Nisha", 240000, 1, null],
      [2, "Arjun", 180000, 1, 1],
      [3, "Farah", 250000, 1, 1],
      [4, "Kiran", 160000, 2, 1],
      [5, "Leela", 175000, 2, 4],
      [6, "Omar", 175000, 2, 4],
      [7, "Priya", 140000, 3, 1],
      [8, "Sam", 120000, 3, 7],
    ],
  },
];

const sales: Table[] = [
  {
    name: "daily_sales",
    columns: ["sale_date", "amount"],
    rows: [
      ["2026-01-01", 1000],
      ["2026-01-02", 1500],
      ["2026-01-03", 2000],
      ["2026-01-04", 1200],
      ["2026-01-06", 2500],
      ["2026-01-07", 2500],
      ["2026-01-10", 1800],
    ],
  },
];

const pipeline: Table[] = [
  {
    name: "raw_events",
    columns: ["event_id", "user_id", "event_type", "loaded_at"],
    rows: [
      ["e1", 11, "signup", "2026-01-01 09:00"],
      ["e2", 12, "signup", "2026-01-01 09:05"],
      ["e1", 11, "signup", "2026-01-01 10:00"],
      ["e3", 11, "purchase", "2026-01-01 10:10"],
      ["e4", 13, "signup", "2026-01-01 10:20"],
      ["e3", 11, "refund", "2026-01-01 11:00"],
      ["e1", 11, "signup", "2026-01-01 11:30"],
    ],
  },
  {
    name: "pipeline_runs",
    columns: ["run_date", "status"],
    rows: [
      ["2026-01-01", "success"],
      ["2026-01-02", "failed"],
      ["2026-01-03", "failed"],
      ["2026-01-04", "failed"],
      ["2026-01-05", "success"],
      ["2026-01-06", "failed"],
      ["2026-01-07", "success"],
      ["2026-01-08", "failed"],
      ["2026-01-09", "failed"],
    ],
  },
];

export const datasets = { shop, company, sales, pipeline };

export const questions: Question[] = [
  {
    slug: "total-spend-per-customer",
    title: "Total spend per customer",
    level: "Easy",
    skill: "GROUP BY",
    dataset: "shop",
    prompt:
      "Show each customer who has ordered and the total amount of all their orders. Put the biggest spender first.",
    returns: ["name", "total"],
    ordered: true,
    starter: "SELECT c.name, o.amount AS total\nFROM orders o\nJOIN customers c ON c.id = o.customer_id;",
    hint: "The starter gives one row per order. Collapse those rows to one per customer with GROUP BY, and add the amounts with SUM.",
    solution:
      "SELECT c.name, SUM(o.amount) AS total\nFROM orders o\nJOIN customers c ON c.id = o.customer_id\nGROUP BY c.id, c.name\nORDER BY total DESC;",
    why: "Group by the customer’s id as well as the name. Two different customers can share a name, and grouping by name alone would merge them.",
  },
  {
    slug: "customers-with-no-orders",
    title: "Customers with no orders",
    level: "Easy",
    skill: "LEFT JOIN",
    dataset: "shop",
    prompt: "Find the customers who have never placed an order.",
    returns: ["name"],
    starter: "SELECT c.name\nFROM customers c\nLEFT JOIN orders o ON o.customer_id = c.id;",
    hint: "A LEFT JOIN keeps customers without a match and fills the order columns with NULL. Keep only those rows.",
    solution:
      "SELECT c.name\nFROM customers c\nLEFT JOIN orders o ON o.customer_id = c.id\nWHERE o.id IS NULL;",
    why: "This is called an anti-join. NOT EXISTS works too. Be careful with NOT IN: if the list contains a single NULL, it returns no rows at all.",
  },
  {
    slug: "orders-above-average",
    title: "Orders above the average",
    level: "Easy",
    skill: "Subquery",
    dataset: "shop",
    prompt: "List the orders whose amount is higher than the average order amount.",
    returns: ["id", "amount"],
    starter: "SELECT id, amount\nFROM orders\nWHERE amount > 0;",
    hint: "You can’t write WHERE amount > AVG(amount). Work out the average in its own SELECT, inside brackets.",
    solution: "SELECT id, amount\nFROM orders\nWHERE amount > (SELECT AVG(amount) FROM orders);",
    why: "WHERE runs row by row before any grouping, so an aggregate isn’t available there yet. The subquery runs first and hands back one number to compare against.",
  },
  {
    slug: "employees-paid-more-than-manager",
    title: "Paid more than their manager",
    level: "Easy",
    skill: "Self join",
    dataset: "company",
    prompt: "Find the employees who earn more than their own manager.",
    returns: ["employee", "manager"],
    starter: "SELECT e.name AS employee, m.name AS manager\nFROM employees e\nJOIN employees m ON m.id = e.id;",
    hint: "Join the table to itself: once as the employee, once as the manager. Check the join condition in the starter, then compare the two salaries.",
    solution:
      "SELECT e.name AS employee, m.name AS manager\nFROM employees e\nJOIN employees m ON m.id = e.manager_id\nWHERE e.salary > m.salary;",
    why: "Clear aliases do most of the work in a self join. The inner join also drops Nisha, who has no manager to compare with.",
  },
  {
    slug: "second-highest-salary",
    title: "Second highest salary",
    level: "Medium",
    skill: "MAX and subquery",
    dataset: "company",
    prompt: "Return the second highest salary in the company, as one row.",
    returns: ["salary"],
    starter: "SELECT MAX(salary) AS salary\nFROM employees;",
    hint: "Either find the highest salary below the maximum, or rank distinct salaries and keep rank 2.",
    solution: "SELECT MAX(salary) AS salary\nFROM employees\nWHERE salary < (SELECT MAX(salary) FROM employees);",
    why: "This version handles ties at the top and returns NULL when there is no second salary. For the Nth highest, switch to DENSE_RANK, because this pattern doesn’t stretch past two.",
  },
  {
    slug: "top-earner-per-department",
    title: "Top earner in each department",
    level: "Medium",
    skill: "RANK",
    dataset: "company",
    prompt: "Find the highest paid employee in every department. If two people tie, show both.",
    returns: ["department", "name", "salary"],
    starter:
      "SELECT d.name AS department, e.name, e.salary\nFROM employees e\nJOIN departments d ON d.id = e.department_id;",
    hint: "Rank employees inside each department with RANK() OVER (PARTITION BY … ORDER BY … DESC), then keep rank 1 in an outer query.",
    solution:
      "SELECT department, name, salary\nFROM (\n  SELECT d.name AS department, e.name, e.salary,\n         RANK() OVER (PARTITION BY d.id ORDER BY e.salary DESC) AS rnk\n  FROM employees e\n  JOIN departments d ON d.id = e.department_id\n) ranked\nWHERE rnk = 1;",
    why: "ROW_NUMBER would silently drop Leela or Omar, who earn the same. RANK and DENSE_RANK keep ties. Always ask the interviewer how ties should be handled.",
  },
  {
    slug: "running-total",
    title: "Running total of sales",
    level: "Medium",
    skill: "SUM OVER",
    dataset: "sales",
    prompt: "For each day, show the sales amount and the total of all sales up to and including that day, oldest first.",
    returns: ["sale_date", "amount", "running_total"],
    ordered: true,
    starter: "SELECT sale_date, amount, amount AS running_total\nFROM daily_sales\nORDER BY sale_date;",
    hint: "SUM can be a window function. Add OVER (ORDER BY sale_date) and it adds up everything so far.",
    solution:
      "SELECT sale_date, amount,\n       SUM(amount) OVER (ORDER BY sale_date) AS running_total\nFROM daily_sales\nORDER BY sale_date;",
    why: "With ORDER BY and no frame, the window includes every row that ties on the date. If dates can repeat, add ROWS UNBOUNDED PRECEDING to move one row at a time.",
  },
  {
    slug: "day-over-day-change",
    title: "Change from the previous sale day",
    level: "Medium",
    skill: "LAG",
    dataset: "sales",
    prompt:
      "For each day, show how much sales changed from the previous recorded day, oldest first. The first day should be NULL.",
    returns: ["sale_date", "change"],
    ordered: true,
    starter: "SELECT sale_date, amount AS change\nFROM daily_sales\nORDER BY sale_date;",
    hint: "LAG(amount) OVER (ORDER BY sale_date) reads the amount from the row before. Subtract it.",
    solution:
      "SELECT sale_date,\n       amount - LAG(amount) OVER (ORDER BY sale_date) AS change\nFROM daily_sales\nORDER BY sale_date;",
    why: "LAG looks at the previous row, not the previous calendar day. This table has gaps, so 6 January is compared with 4 January. Say that out loud in an interview.",
  },
  {
    slug: "cancellation-rate-by-month",
    title: "Cancellation rate by month",
    level: "Medium",
    skill: "CASE WHEN",
    dataset: "shop",
    prompt:
      "For each month, show the percentage of orders that were cancelled, rounded to one decimal place. Show months as YYYY-MM, oldest first.",
    returns: ["month", "cancelled_pct"],
    ordered: true,
    starter:
      "SELECT strftime('%Y-%m', order_date) AS month,\n       COUNT(*) AS cancelled_pct\nFROM orders\nGROUP BY month\nORDER BY month;",
    hint: "Turn each cancelled order into 1 and the rest into 0 with CASE, then divide by the count. Multiply by 100.0, not 100.",
    solution:
      "SELECT strftime('%Y-%m', order_date) AS month,\n       ROUND(100.0 * SUM(CASE WHEN status = 'cancelled' THEN 1 ELSE 0 END) / COUNT(*), 1) AS cancelled_pct\nFROM orders\nGROUP BY month\nORDER BY month;",
    why: "Whole number divided by whole number drops the decimals in many databases. Starting with 100.0 forces decimal division.",
  },
  {
    slug: "remove-duplicate-events",
    title: "Keep the latest copy of each event",
    level: "Medium",
    skill: "ROW_NUMBER",
    dataset: "pipeline",
    prompt:
      "The same event was loaded more than once. Return one row per event_id, keeping the most recently loaded version.",
    returns: ["event_id", "event_type", "loaded_at"],
    starter: "SELECT DISTINCT event_id, event_type, loaded_at\nFROM raw_events;",
    hint: "DISTINCT can’t help because the copies differ. Number the copies of each event from newest to oldest and keep number 1.",
    solution:
      "SELECT event_id, event_type, loaded_at\nFROM (\n  SELECT *,\n         ROW_NUMBER() OVER (PARTITION BY event_id ORDER BY loaded_at DESC) AS rn\n  FROM raw_events\n) numbered\nWHERE rn = 1;",
    why: "Deduplicating this way makes a load safe to re-run. In BigQuery, Snowflake and Databricks you can skip the outer query and write QUALIFY rn = 1.",
  },
  {
    slug: "find-missing-dates",
    title: "Find the missing dates",
    level: "Hard",
    skill: "Recursive CTE",
    dataset: "sales",
    prompt: "Some days have no row in daily_sales. List every missing date between the first and last date in the table.",
    returns: ["missing_date"],
    starter:
      "WITH RECURSIVE calendar(day) AS (\n  SELECT MIN(sale_date) FROM daily_sales\n  UNION ALL\n  SELECT date(day, '+1 day') FROM calendar\n  WHERE day < (SELECT MAX(sale_date) FROM daily_sales)\n)\nSELECT day AS missing_date\nFROM calendar;",
    hint: "The starter already builds the full calendar. Now keep only the days that daily_sales doesn’t have.",
    solution:
      "WITH RECURSIVE calendar(day) AS (\n  SELECT MIN(sale_date) FROM daily_sales\n  UNION ALL\n  SELECT date(day, '+1 day') FROM calendar\n  WHERE day < (SELECT MAX(sale_date) FROM daily_sales)\n)\nSELECT day AS missing_date\nFROM calendar\nLEFT JOIN daily_sales s ON s.sale_date = calendar.day\nWHERE s.sale_date IS NULL;",
    why: "You can’t select rows that aren’t there, so you build the full list first and compare. Most warehouses keep a permanent date dimension table for exactly this.",
  },
  {
    slug: "longest-failure-streaks",
    title: "Pipeline failure streaks",
    level: "Hard",
    skill: "Gaps and islands",
    dataset: "pipeline",
    prompt:
      "Find every run of two or more failed days in a row. Show the first day, the last day and how many days it lasted.",
    returns: ["first_day", "last_day", "days"],
    starter:
      "SELECT run_date AS first_day, run_date AS last_day, 1 AS days\nFROM pipeline_runs\nWHERE status = 'failed';",
    hint: "Number the failed days in order, then subtract that number from the date. Days in the same streak give the same answer, so you can group by it.",
    solution:
      "WITH failed AS (\n  SELECT run_date,\n         date(run_date, '-' || ROW_NUMBER() OVER (ORDER BY run_date) || ' day') AS streak\n  FROM pipeline_runs\n  WHERE status = 'failed'\n)\nSELECT MIN(run_date) AS first_day, MAX(run_date) AS last_day, COUNT(*) AS days\nFROM failed\nGROUP BY streak\nHAVING COUNT(*) >= 2;",
    why: "Dates and row numbers both go up by one inside a streak, so the difference stays constant until there is a gap. The same trick finds login streaks and user sessions.",
  },
];

export function getQuestion(slug: string) {
  return questions.find((q) => q.slug === slug);
}

function literal(v: string | number | null) {
  if (v === null) return "NULL";
  return typeof v === "number" ? String(v) : `'${v.replace(/'/g, "''")}'`;
}

/** CREATE + INSERT statements for a question's tables. */
export function setupSql(dataset: keyof typeof datasets) {
  return datasets[dataset]
    .map((t) => {
      const cols = t.columns.map((c, i) => {
        const isText = t.rows.some((r) => typeof r[i] === "string");
        return `${c} ${isText ? "TEXT" : "INTEGER"}`;
      });
      const values = t.rows.map((r) => `(${r.map(literal).join(", ")})`).join(", ");
      return `CREATE TABLE ${t.name} (${cols.join(", ")}); INSERT INTO ${t.name} VALUES ${values};`;
    })
    .join("\n");
}

export type ResultSet = { columns: string[]; rows: (string | number | null)[][]; total: number };

export type Verdict = { ok: true } | { ok: false; reason: string };

/** Column names are not compared: only the values, their order in the row, and (if asked) row order. */
export function compareResults(got: ResultSet, want: ResultSet, ordered = false): Verdict {
  if (got.columns.length === 0) {
    return { ok: false, reason: "Your query didn’t return any columns. Start it with SELECT or WITH." };
  }
  if (got.columns.length !== want.columns.length) {
    return {
      ok: false,
      reason: `Return ${want.columns.length} ${want.columns.length === 1 ? "column" : "columns"}: ${want.columns.join(", ")}. Yours has ${got.columns.length}.`,
    };
  }
  if (got.total !== want.total) {
    return {
      ok: false,
      reason: `The answer has ${want.total} ${want.total === 1 ? "row" : "rows"}. Yours has ${got.total}.`,
    };
  }
  const key = (r: (string | number | null)[]) =>
    JSON.stringify(r.map((v) => (typeof v === "number" ? Math.round(v * 100) / 100 : v)));
  const a = got.rows.map(key);
  const b = want.rows.map(key);
  if ([...a].sort().join("\n") !== [...b].sort().join("\n")) {
    return { ok: false, reason: "Right shape, but some values are different. Check your calculation or filter." };
  }
  if (ordered && a.join("\n") !== b.join("\n")) {
    return { ok: false, reason: "Right rows, wrong order. Check your ORDER BY." };
  }
  return { ok: true };
}
