// Search titles and descriptions for the practice pages. The page heading tells
// a story ("Sales doubled overnight"); the search title says what someone with
// that problem would type. Titles: up to 60 characters. Descriptions: up to 160.
// Every slug in lib/catalog.ts needs an entry.

export const practiceSeo: Record<string, { title: string; description: string }> = {
  // Pipelines
  "sales-doubled-overnight": {
    title: "Airflow retry loaded duplicate rows: cause and fix",
    description: "An Airflow retry doubled the sales table. Read the log, find the cause and choose the fix that makes a load safe to run twice. Every answer explained.",
  },
  "revenue-went-blank": {
    title: "Nulls after a schema change: find and fix the bug",
    description: "Revenue is empty but no task failed. Compare two JSON orders, find the renamed field in the Python parser and choose a fix that catches it next time.",
  },
  "one-spark-task-never-finishes": {
    title: "Data skew in a Spark join: diagnose and fix it",
    description: "199 of 200 Spark tasks finish in seconds and one takes 41 minutes. Read the Spark UI, find the skewed key and compare the fixes, from salting to AQE.",
  },
  "query-scans-the-whole-table": {
    title: "BigQuery partition filter not working: find out why",
    description: "Two BigQuery queries return the same rows, but one scans 1.3 TB instead of 38 GB. Find what stops partition pruning and how to bring the cost back down.",
  },
  "kafka-consumer-falling-behind": {
    title: "Kafka consumer lag: why more consumers don’t help",
    description: "Kafka lag keeps growing even after going from 4 consumers to 10. Work out why from the partition table, then choose what to do first. Answers explained.",
  },
  "assistant-quotes-old-policy": {
    title: "RAG returning outdated answers: find the cause",
    description: "An AI assistant quotes a policy that changed last week. Check the search results and sync log, find the stale chunks and choose the fix that lasts.",
  },
  // System design
  "design-daily-shop-report": {
    title: "Batch data pipeline design: practice question",
    description: "Design a nightly pipeline that turns CSV files from 40 shops into one report by 8 am. Decide on schedule, storage and late files, with trade-offs explained.",
  },
  "design-live-delivery-map": {
    title: "Real-time location tracking: system design question",
    description: "Design live tracking for 20,000 delivery riders with a message queue. Choose the Kafka key, the store behind the map and where a year of history goes.",
  },
  "design-copy-production-database": {
    title: "Change data capture (CDC): system design question",
    description: "Copy a 500 million row database to the warehouse within 15 minutes. Compare full loads, updated_at and CDC, then handle deletes and new columns.",
  },
  "design-company-docs-assistant": {
    title: "RAG system design question: company documents",
    description: "Design an AI assistant over 8,000 company documents. Decide on retrieval, private documents and how to test answer quality, with every choice explained.",
  },
  // SQL
  "total-spend-per-customer": {
    title: "SQL GROUP BY question: total spend per customer",
    description: "Practise SQL joins and GROUP BY by finding each customer’s total spend. Write the query, run it in your browser and check it. Hint and answer included.",
  },
  "customers-with-no-orders": {
    title: "SQL question: find customers with no orders",
    description: "Find customers who never placed an order, using LEFT JOIN or NOT EXISTS. Run your SQL in the browser and check the result. Hint and answer included.",
  },
  "orders-above-average": {
    title: "SQL subquery question: orders above the average",
    description: "List the orders above the average amount with a SQL subquery. Write it, run it in your browser and check the result. Hint and answer included.",
  },
  "employees-paid-more-than-manager": {
    title: "SQL question: employees who earn more than their manager",
    description: "A classic SQL self join question: find employees paid more than their own manager. Run your query in the browser and check it. Answer included.",
  },
  "second-highest-salary": {
    title: "Second highest salary in SQL: question and answer",
    description: "Find the second highest salary in SQL and handle ties correctly. Write your query, run it in the browser and check it. Hint and answer included.",
  },
  "top-earner-per-department": {
    title: "SQL question: highest salary in each department",
    description: "Find the highest paid employee in every department, ties included, using RANK. Run your SQL in the browser and check it. Hint and answer included.",
  },
  "running-total": {
    title: "Running total in SQL: question and answer",
    description: "Calculate a running total of daily sales with a SQL window function. Write it, run it in your browser and check the result. Hint and answer included.",
  },
  "day-over-day-change": {
    title: "SQL LAG question: change from the previous day",
    description: "Use the LAG window function to compare each day’s sales with the sale day before. Run your SQL in the browser and check it. Hint and answer included.",
  },
  "cancellation-rate-by-month": {
    title: "SQL CASE WHEN question: cancellation rate by month",
    description: "Calculate the share of orders cancelled each month with CASE WHEN. Write the SQL, run it in your browser and check it. Hint and answer included.",
  },
  "remove-duplicate-events": {
    title: "Remove duplicates with ROW_NUMBER: SQL question",
    description: "Keep only the latest copy of each event with ROW_NUMBER, a daily job in data engineering. Run your SQL in the browser and check it. Answer included.",
  },
  "find-missing-dates": {
    title: "Find missing dates in SQL: question and answer",
    description: "List the dates with no row in a sales table, using a recursive CTE as a calendar. Run your SQL in the browser and check it. Hint and answer included.",
  },
  "longest-failure-streaks": {
    title: "Gaps and islands in SQL: question and answer",
    description: "Solve a gaps and islands problem: find runs of failed pipeline days in SQL. Run your query in the browser and check it. Hint and answer included.",
  },
};
