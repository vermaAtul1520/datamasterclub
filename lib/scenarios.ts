// Practice that isn't SQL: broken pipelines and system design. Both are a
// situation plus a few decisions, so they share one format and one screen.
//
// Every step needs exactly one "best" option. "okay" = works, but there is a
// better answer. Each option explains itself, because the explanation is the
// lesson. To add one: append to `scenarios`; `slug` becomes /practice/<slug>.

import type { Level } from "@/lib/practice";

export type Verdict = "best" | "okay" | "no";
export type Option = { text: string; verdict: Verdict; why: string };
export type Step = { ask: string; options: Option[] };
export type Evidence =
  | { kind: "log" | "code"; label: string; body: string }
  | { kind: "table"; label: string; columns: string[]; rows: (string | number | null)[][] };

export type Scenario = {
  slug: string;
  area: "pipelines" | "design";
  title: string;
  level: Level;
  skill: string;
  situation: string;
  facts?: string[];
  evidence?: Evidence[];
  steps: Step[];
  lesson: string;
  /** The finished data flow, in order (design scenarios). */
  flow?: string[];
  followUps: string[];
};

export const scenarios: Scenario[] = [
  {
    slug: "sales-doubled-overnight",
    area: "pipelines",
    title: "Sales doubled overnight",
    level: "Easy",
    skill: "Airflow",
    situation:
      "The sales head is delighted: yesterday’s sales are exactly double a normal day. The shops say it was an ordinary Thursday. The nightly load shows as successful.",
    evidence: [
      {
        kind: "log",
        label: "load_sales, last night",
        body: `02:00  started for 24 December
02:01  read 1200 orders
02:02  inserted 1200 rows into sales
02:03  ERROR connection lost, task failed
02:08  retry 1 of 3 started
02:09  read 1200 orders
02:10  inserted 1200 rows into sales
02:10  success`,
      },
      {
        kind: "code",
        label: "load_sales.py",
        body: `def load_sales(day):
    orders = read_orders(day)
    insert_rows("sales", orders)
    send_summary(day)`,
      },
    ],
    steps: [
      {
        ask: "What went wrong?",
        options: [
          { text: "The shops’ files contained every order twice that night", verdict: "no", why: "Both attempts read 1200 orders, the normal number. The source is fine." },
          { text: "The retry inserted rows that were already there", verdict: "best", why: "The first attempt saved its rows and then failed. The retry started from the top and saved them again." },
          { text: "The retry read the wrong day", verdict: "no", why: "It read the same 1200 orders for the same day. The problem is what it did with them." },
        ],
      },
      {
        ask: "How do you stop it happening again?",
        options: [
          { text: "Turn off retries for this task", verdict: "no", why: "Now every short network problem needs someone awake at 2 am. Retries are useful when the task is safe to repeat." },
          { text: "Use SELECT DISTINCT in the sales report", verdict: "no", why: "That hides the problem in one report. Every other user of the table still sees double, and two genuine identical rows would be merged." },
          { text: "Replace the day’s rows in one transaction", verdict: "best", why: "Delete that day, insert that day, commit together. Run it once or five times and the table ends up the same." },
          { text: "Check whether the day has rows, and skip if it does", verdict: "okay", why: "It prevents doubles, but if the first attempt saved only half the rows, the retry skips and leaves the day incomplete." },
        ],
      },
    ],
    lesson:
      "A load that gives the same result however many times it runs is called idempotent. Assume every task will run twice one day, because it will.",
    followUps: ["How would you clean up yesterday’s rows today?", "How would MERGE on order_id compare with delete and insert?", "Which check would have caught this before the sales head did?"],
  },
  {
    slug: "revenue-went-blank",
    area: "pipelines",
    title: "Revenue went blank",
    level: "Easy",
    skill: "Python, data quality",
    situation: "Revenue has been empty since Tuesday, but the number of orders looks normal. No task has failed. The app team shipped a new version on Tuesday morning.",
    evidence: [
      {
        kind: "table",
        label: "daily_revenue",
        columns: ["day", "orders", "revenue"],
        rows: [
          ["Sunday", 5120, 812400],
          ["Monday", 4980, 790150],
          ["Tuesday", 5044, null],
          ["Wednesday", 5201, null],
        ],
      },
      {
        kind: "code",
        label: "One order from Monday, one from Tuesday",
        body: `{"order_id": 88121, "amount": 450, "city": "Pune"}
{"order_id": 93407, "total_amount": 450, "city": "Pune"}`,
      },
      {
        kind: "code",
        label: "parse_orders.py",
        body: `def parse(order):
    return {
        "order_id": order["order_id"],
        "amount": order.get("amount"),
    }`,
      },
    ],
    steps: [
      {
        ask: "Why did nothing fail?",
        options: [
          { text: "order.get returns None when a field is missing", verdict: "best", why: "The app renamed amount to total_amount. order.get(\"amount\") quietly gives None, so the load carried on with empty values." },
          { text: "The app stopped sending prices with its orders", verdict: "no", why: "Look at Tuesday’s order again. The price is there under a different name." },
          { text: "The revenue query is dividing by zero", verdict: "no", why: "The order counts are normal and the query didn’t change. The amounts were already empty when they were loaded." },
        ],
      },
      {
        ask: "What do you do?",
        options: [
          { text: "Read total_amount from now on, as that’s the new field name", verdict: "okay", why: "New days will be right, but Tuesday and Wednesday stay blank, and the next rename will slip through in the same way." },
          { text: "Fill the empty amounts with 0", verdict: "no", why: "A blank tells people something is missing. A zero tells them the company earned nothing. That is worse." },
          { text: "Accept both names, reload from Tuesday, reject blanks", verdict: "best", why: "This fixes the parser, repairs the days already loaded, and makes sure the next surprise stops the load instead of reaching a report." },
        ],
      },
    ],
    lesson: "A crash is better than a quiet wrong number. Check the data as it arrives: required fields are present, and today’s totals look like a normal day.",
    followUps: ["What would you agree with the app team so you hear about renames first?", "How would you reload two days without doubling the orders?", "Which fields deserve a hard failure, and which only a warning?"],
  },
  {
    slug: "one-spark-task-never-finishes",
    area: "pipelines",
    title: "One Spark task never finishes",
    level: "Medium",
    skill: "PySpark, Databricks",
    situation: "A job that joins orders to customers used to take 10 minutes. Now it takes nearly an hour. For most of that time the screen says 199 of 200 tasks are done.",
    evidence: [
      {
        kind: "table",
        label: "Spark UI, tasks in the join stage",
        columns: ["", "Fastest", "Middle", "Slowest"],
        rows: [
          ["Duration", "4 s", "6 s", "41 min"],
          ["Data read", "11 MB", "14 MB", "29 GB"],
        ],
      },
      {
        kind: "code",
        label: "The join",
        body: `orders.join(customers, on="customer_id", how="left")`,
      },
      {
        kind: "table",
        label: "Orders per customer_id, highest first",
        columns: ["customer_id", "orders"],
        rows: [
          ["0 (guest checkout)", "310,000,000"],
          ["48211", "9,120"],
          ["10377", "8,954"],
        ],
      },
    ],
    steps: [
      {
        ask: "Why is one task so slow?",
        options: [
          { text: "One machine in the cluster is faulty", verdict: "no", why: "A slow machine would take longer over the same amount of data. This task has about 2000 times more data than the others." },
          { text: "The customers table has become too big for this cluster", verdict: "no", why: "Then most tasks would be slow. 199 of them finish in seconds." },
          { text: "All guest orders share one key, so one task gets them", verdict: "best", why: "A join sends every row with the same key to the same task. Customer 0 has 310 million rows. This is called data skew." },
        ],
      },
      {
        ask: "What is the best fix?",
        options: [
          { text: "Add more machines", verdict: "no", why: "A single task runs on a single core. The extra machines would sit and wait for it like the rest." },
          { text: "Join only real customers, then add the guest orders back", verdict: "best", why: "Guests have no customer record to find, so they don’t need the join at all. Split them off, join the rest, and union the two." },
          { text: "Raise the number of shuffle partitions from 200 to 2000", verdict: "no", why: "That spreads different keys more thinly. Every row for key 0 still lands in the same partition." },
          { text: "Turn on Spark’s adaptive skew join handling", verdict: "okay", why: "Worth having on: it can split an oversized partition into pieces. But you’d still shuffle 310 million rows that can never match a customer." },
        ],
      },
    ],
    lesson: "When almost every task is done and one isn’t, compare its data size with the middle task. If it’s far bigger, find the key responsible and ask whether those rows need the join at all.",
    followUps: ["What if the heavy key were a real customer that must be joined?", "When would a broadcast join avoid the problem completely?", "What is salting, and what does it cost you?"],
  },
  {
    slug: "query-scans-the-whole-table",
    area: "pipelines",
    title: "The bill that jumped",
    level: "Medium",
    skill: "BigQuery",
    situation: "The BigQuery bill jumped this month. One dashboard query is responsible. It shows a single month of events and was “tidied up” three weeks ago.",
    facts: ["The events table is partitioned by event_date, one partition per day.", "It holds three years of data.", "The project pays by the amount of data scanned."],
    evidence: [
      {
        kind: "code",
        label: "Before: scans 38 GB",
        body: `SELECT country, COUNT(*) AS visits
FROM events
WHERE event_date >= '2026-11-01'
  AND event_date <  '2026-12-01'
GROUP BY country`,
      },
      {
        kind: "code",
        label: "After: scans 1.3 TB",
        body: `SELECT country, COUNT(*) AS visits
FROM events
WHERE FORMAT_DATE('%Y-%m', event_date) = '2026-11'
GROUP BY country`,
      },
    ],
    steps: [
      {
        ask: "Both queries return the same rows. Why does the new one scan so much more?",
        options: [
          { text: "FORMAT_DATE is a slow function", verdict: "no", why: "It uses a little more compute, but this project pays for data read. The question is why it reads three years of data." },
          { text: "The filter wraps the partition column in a function", verdict: "best", why: "BigQuery skips partitions when it can compare event_date directly with a value. Once the column is inside a function it reads every day and filters afterwards." },
          { text: "Grouping by country makes it read every column in the table", verdict: "no", why: "The grouping is the same in both versions, and only the columns a query names are read." },
        ],
      },
      {
        ask: "What do you change?",
        options: [
          { text: "Add LIMIT 1000 to the query", verdict: "no", why: "LIMIT cuts the rows you get back. The scan has already happened, and you pay for the scan." },
          { text: "Go back to comparing event_date with two dates", verdict: "best", why: "The query reads one month of partitions again. Then turn on “require partition filter” for the table, so the next tidy-up gets an error instead of a bill." },
          { text: "Run the dashboard once a day instead of every hour", verdict: "okay", why: "Fewer runs cost less, and it may be sensible anyway. Each run would still read about 35 times more data than it needs." },
        ],
      },
    ],
    lesson: "Leave the partition column on its own in the filter. Two queries can give the same answer at very different prices, so check the estimated bytes before you merge a change.",
    followUps: ["How does clustering differ from partitioning?", "When would you build a small daily summary table instead?", "What is the equivalent advice in Snowflake or Databricks?"],
  },
  {
    slug: "kafka-consumer-falling-behind",
    area: "pipelines",
    title: "The consumer that can’t keep up",
    level: "Medium",
    skill: "Kafka",
    situation: "Order confirmations are arriving more than 20 minutes late, and the delay is growing. Someone already raised the number of consumers from 4 to 10. It made no difference.",
    facts: [
      "160 messages a second arrive, spread evenly.",
      "Messages use order_id as the key, and each order’s updates must stay in sequence.",
      "A consumer saves each message to the database separately, about 40 ms each. That is 25 a second.",
    ],
    evidence: [
      {
        kind: "table",
        label: "Consumer group for the orders topic",
        columns: ["Partition", "Consumer", "Messages waiting"],
        rows: [
          ["0", "consumer-1", "36,120"],
          ["1", "consumer-2", "35,870"],
          ["2", "consumer-3", "36,402"],
          ["3", "consumer-4", "35,991"],
          ["none", "consumer-5 to consumer-10", "idle"],
        ],
      },
    ],
    steps: [
      {
        ask: "Why didn’t more consumers help?",
        options: [
          { text: "The new consumers have a network fault", verdict: "no", why: "They are connected and healthy. They have simply been given nothing to do." },
          { text: "Kafka has to be restarted before it notices new consumers", verdict: "no", why: "A group shares out its partitions again as soon as a consumer joins. It did, and there weren’t enough to go round." },
          { text: "The topic has 4 partitions, so only 4 consumers can work", verdict: "best", why: "Within a group, each partition is read by one consumer. With 4 partitions, the other 6 wait. Four consumers handle 100 a second, and 160 arrive." },
        ],
      },
      {
        ask: "What would you do first?",
        options: [
          { text: "Save messages to the database in batches", verdict: "best", why: "Most of the 40 ms is the round trip to the database. Saving 100 at a time makes each consumer many times faster, and order is kept because the partitions don’t change." },
          { text: "Raise the topic to 10 partitions, one per consumer", verdict: "okay", why: "Ten consumers could handle 250 a second. But an order’s key may now map to a different partition, so its updates can be handled out of sequence around the change. Plan that carefully." },
          { text: "Skip to the newest message", verdict: "no", why: "The delay disappears, and so do about 144,000 order confirmations." },
          { text: "Add 10 more consumers", verdict: "no", why: "There are still only 4 partitions. You’d have 16 idle consumers instead of 6." },
        ],
      },
    ],
    lesson: "Partitions set the limit on how many consumers can work at once. Before adding more, work out how much one consumer can handle and make that number bigger.",
    followUps: ["If a consumer crashes halfway through a batch, what happens to those messages?", "How do you make the database write safe to repeat?", "At what point would you alert someone about waiting messages?"],
  },
  {
    slug: "assistant-quotes-old-policy",
    area: "pipelines",
    title: "The AI that quotes an old policy",
    level: "Medium",
    skill: "AI, retrieval",
    situation: "The support assistant tells customers they have 30 days to return an item. The policy changed to 14 days last week. The document was updated, and the sync job says it succeeded.",
    evidence: [
      {
        kind: "table",
        label: "What the search returned for “How long do I have to return this?”",
        columns: ["Text found", "Saved on", "Score"],
        rows: [
          ["Items can be returned within 30 days…", "3 March", 0.91],
          ["Items can be returned within 14 days…", "18 December", 0.89],
          ["Delivery takes 3 to 5 days…", "3 March", 0.62],
        ],
      },
      {
        kind: "log",
        label: "Document sync, 18 December",
        body: `returns-policy.md changed
split into 3 pieces
3 pieces added to the index
0 pieces removed
success`,
      },
      {
        kind: "code",
        label: "answer.py",
        body: `pieces = index.search(question, top=1)
answer = model.ask(question, context=pieces)`,
      },
    ],
    steps: [
      {
        ask: "Where did the wrong answer come from?",
        options: [
          { text: "The model made it up", verdict: "no", why: "It repeated what it was given. The 30 days came from the first piece of text the search returned." },
          { text: "The old version is still in the index", verdict: "best", why: "The sync added the new pieces and removed none. Both versions compete, and the old one scored slightly higher." },
          { text: "The new version of the document was never added", verdict: "no", why: "It’s there in second place, with the 14 days in it." },
        ],
      },
      {
        ask: "What is the best fix?",
        options: [
          { text: "Use a larger model", verdict: "no", why: "A better model given only the old policy will explain the old policy more nicely." },
          { text: "Fetch more pieces and ask the model to prefer the newest", verdict: "okay", why: "It would probably help here. But it relies on both versions being found every time, and the index fills up with outdated text." },
          { text: "Replace all of a document’s pieces whenever it changes", verdict: "best", why: "Delete everything saved for that document, then add the new pieces. Do the same when a document is deleted, and the index always matches the source." },
        ],
      },
    ],
    lesson: "When an AI answer is wrong, check in this order: the source data, what the search returned, then the model. Many “AI problems” are pipeline problems.",
    followUps: ["How would you test that this never comes back?", "What should the assistant say when nothing relevant is found?", "How would you show customers where an answer came from?"],
  },
  {
    slug: "design-daily-shop-report",
    area: "design",
    title: "A daily report for 40 shops",
    level: "Easy",
    skill: "Batch pipeline",
    situation: "Each of 40 shops uploads a CSV of its sales after closing. Head office wants one report, ready by 8 am. You are the only data engineer.",
    facts: ["About 2 million rows a day in total.", "Files arrive between 10 pm and 1 am.", "One or two shops are late most weeks."],
    steps: [
      {
        ask: "How often should the pipeline run?",
        options: [
          { text: "Stream every sale as it happens", verdict: "no", why: "The shops send one file a night, so there is nothing to stream. You’d be looking after a complex system to produce a report read once a day." },
          { text: "Once a night, after the files arrive", verdict: "best", why: "It matches how the data arrives and when people read it. It’s also the easiest to run alone." },
          { text: "Every 15 minutes all day, in case a file is early", verdict: "okay", why: "It would work, but nearly every run would find nothing new." },
        ],
      },
      {
        ask: "What do you do with each file when it arrives?",
        options: [
          { text: "Load it into the sales table, then delete it", verdict: "no", why: "When someone finds a mistake in your code next month, there’s nothing left to load again." },
          { text: "Open it, clean it by hand, then load the clean version", verdict: "no", why: "That’s 40 files every night, and no record of what was changed." },
          { text: "Keep the original in cloud storage, then load a copy", verdict: "best", why: "Storage is cheap. With the originals untouched, you can rebuild any day from scratch." },
        ],
      },
      {
        ask: "It’s 7 am and two shops haven’t sent a file. What should happen?",
        options: [
          { text: "Publish 38 shops and name the two missing", verdict: "best", why: "People get what is known, and can see what isn’t. When the files arrive, rerun only those two shops." },
          { text: "Hold the report until all 40 arrive", verdict: "no", why: "One shop with bad internet now decides whether anyone gets a report." },
          { text: "Use yesterday’s numbers for the two shops", verdict: "no", why: "The total looks complete and is wrong, and nobody reading it can tell." },
        ],
      },
    ],
    lesson: "Start from when the data arrives and when people need it. The simplest design that meets both is usually right, especially when one person has to look after it.",
    flow: ["Shop files", "Cloud storage (originals)", "Staging table", "Checks", "Sales table", "Report"],
    followUps: ["Which checks would you run before publishing?", "What changes if head office wants numbers every hour?", "How do you handle a shop sending a corrected file two days later?"],
  },
  {
    slug: "design-live-delivery-map",
    area: "design",
    title: "A live delivery map",
    level: "Medium",
    skill: "Streaming",
    situation: "A food delivery app has 20,000 riders on the road. Each phone sends its location every 5 seconds. Customers watch their rider move on a map, and analysts want to study routes later.",
    facts: ["That is 4,000 location updates a second.", "A position more than a few seconds old is no use to a customer.", "Analysts need a year of history."],
    steps: [
      {
        ask: "Where should the phones’ updates go first?",
        options: [
          { text: "Straight into the main orders database", verdict: "no", why: "4,000 extra writes a second would compete with customers trying to place orders. If it slows down, the whole app does." },
          { text: "Into a message queue such as Kafka or Pub/Sub", verdict: "best", why: "The queue absorbs busy periods, and the live map and the analysts can each read the same updates at their own pace." },
          { text: "Into a file on the phone, uploaded every 10 minutes", verdict: "no", why: "Fine for the analysts. For the customer, the rider arrives before their dot moves." },
        ],
      },
      {
        ask: "Which key should each message use?",
        options: [
          { text: "The rider’s ID", verdict: "best", why: "All of one rider’s updates go to one partition, in order. With 20,000 riders the load also spreads evenly." },
          { text: "The city", verdict: "no", why: "Bengaluru’s partition would be overloaded while smaller cities’ sit almost empty." },
          { text: "No key, spread at random", verdict: "okay", why: "The load is perfectly even, but a rider’s updates can be handled out of order and the dot jumps backwards. You’d have to compare timestamps every time." },
        ],
      },
      {
        ask: "Where does the map read from?",
        options: [
          { text: "The data warehouse", verdict: "no", why: "Warehouses are built for a few large questions, not thousands of tiny ones every second." },
          { text: "One big table that keeps every position ever sent", verdict: "no", why: "It grows by about 345 million rows a day, and the map only ever wants the newest row." },
          { text: "A fast store of each rider’s latest position", verdict: "best", why: "It holds 20,000 small records and answers in milliseconds. The full history goes separately to cheap storage for the analysts." },
        ],
      },
    ],
    lesson: "One stream can feed two very different needs. Keep the latest value somewhere fast and the full history somewhere cheap.",
    flow: ["Rider phones", "Message queue", "Latest position store and map", "Cloud storage", "Warehouse for analysts"],
    followUps: ["A rider goes through a tunnel and sends two minutes of updates at once. What happens?", "What does the customer see if the queue is delayed?", "How long should exact locations be kept, given they are personal data?"],
  },
  {
    slug: "design-copy-production-database",
    area: "design",
    title: "Copy a busy database to the warehouse",
    level: "Medium",
    skill: "Change data capture",
    situation: "Analysts run heavy queries on the live orders database, and checkout slows down every time. You need a copy in the warehouse that is never more than 15 minutes behind.",
    facts: ["The orders table has 500 million rows.", "Orders are updated many times, and sometimes deleted.", "The app team adds new columns every few weeks."],
    steps: [
      {
        ask: "How do you find out what changed?",
        options: [
          { text: "Copy the whole table every 15 minutes", verdict: "no", why: "Reading 500 million rows 96 times a day puts more load on the database than the analysts did." },
          { text: "Ask for rows where updated_at is recent", verdict: "okay", why: "Simple and often good enough. But a deleted row has no updated_at to find, so your copy keeps orders that no longer exist." },
          { text: "Read the database’s own log of changes", verdict: "best", why: "The log records every insert, update and delete, and reading it is light on the database. This is change data capture. Debezium is a common tool for it." },
        ],
      },
      {
        ask: "How do you apply the changes in the warehouse?",
        options: [
          { text: "Keep raw changes, then merge the latest per order", verdict: "best", why: "Warehouses are quick at large merges. The raw table also lets you replay the changes if something goes wrong." },
          { text: "Update the matching row the moment each change arrives", verdict: "no", why: "Warehouses are built for bulk work. Thousands of single-row updates would be slow and expensive." },
          { text: "Add every change to the orders table as a new row", verdict: "no", why: "An order that changed six times now appears six times, and every total is wrong." },
        ],
      },
      {
        ask: "The app team adds a column without telling you. What should the pipeline do?",
        options: [
          { text: "Stop the pipeline until someone has looked at the change", verdict: "okay", why: "Safe, but you’d miss the 15-minute target every few weeks over a harmless change." },
          { text: "Ignore columns it doesn’t know", verdict: "no", why: "Nothing breaks, until someone asks for that column in three months and the history was never saved." },
          { text: "Accept new columns, alert on removed or changed ones", verdict: "best", why: "A new column is safe to accept. One that disappears or changes type can break reports, so a person should decide." },
        ],
      },
    ],
    lesson: "Deletes are what separate a good copy from a nearly good one. Always ask how your design learns that a row has gone.",
    flow: ["Orders database", "Change log reader", "Raw changes table", "Merge every few minutes", "Orders copy for analysts"],
    followUps: ["How do you load the first 500 million rows?", "How would you prove the copy matches the original?", "What if two changes to one order arrive in the wrong sequence?"],
  },
  {
    slug: "design-company-docs-assistant",
    area: "design",
    title: "An AI assistant for company documents",
    level: "Hard",
    skill: "AI, retrieval",
    situation: "Staff want to ask questions and get answers from 8,000 internal documents. Every answer must show its source. Some HR documents are private to the HR team.",
    facts: ["Around 50 documents change every day.", "Each document already has a list of who can open it.", "A wrong answer about policy could cause real harm."],
    steps: [
      {
        ask: "How does the model get to know your documents?",
        options: [
          { text: "Train the model on all 8,000 documents until it knows them", verdict: "no", why: "It would be out of date after the first day’s 50 changes, and it couldn’t reliably tell you which document an answer came from." },
          { text: "Search for relevant passages and send only those", verdict: "best", why: "This is retrieval. Answers follow the current documents, and you know exactly which passages were used, so you can show them." },
          { text: "Send every document with every question", verdict: "no", why: "8,000 documents is far more than is practical to send each time. It would be slow and expensive, and the useful passage would be buried." },
        ],
      },
      {
        ask: "How do you keep HR documents private?",
        options: [
          { text: "Tell the model firmly never to reveal any HR content", verdict: "no", why: "An instruction is not a lock. If the private text reaches the model, a clever question can get it out." },
          { text: "Leave HR documents out completely", verdict: "okay", why: "Safe, and a sensible first release. But the HR team can’t use the assistant for its own work." },
          { text: "Search only what that person is allowed to open", verdict: "best", why: "Save each document’s access list with its passages. Text the person can’t open never reaches the model, so it can’t leak." },
        ],
      },
      {
        ask: "How do you know it’s good enough to release?",
        options: [
          { text: "Try a few questions yourself", verdict: "no", why: "You’ll ask the questions you already know it can answer, and you can’t repeat the test after the next change." },
          { text: "Release it and count the thumbs up", verdict: "okay", why: "Useful later. But people rarely press the button, and those given a confident wrong answer don’t know it was wrong." },
          { text: "Score it on real questions with known answers and sources", verdict: "best", why: "Collect questions from staff and agree the right answers. Run the full set after every change, checking both the passage found and the answer given." },
        ],
      },
    ],
    lesson: "Most of an AI assistant is data engineering: fresh documents, correct permissions and a way to measure quality. The model is the easiest part to replace.",
    flow: ["Documents and access lists", "Split into passages", "Search index", "Filter by person", "Model", "Answer with sources"],
    followUps: ["What should it say when the documents don’t have the answer?", "How quickly must a permission change take effect?", "Two documents disagree. What does the assistant do?"],
  },
];

export const getScenario = (slug: string) => scenarios.find((s) => s.slug === slug);
