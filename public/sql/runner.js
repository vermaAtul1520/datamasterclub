/* Runs learners' SQL off the main thread so a runaway query can be killed
   by terminating the worker. sql.js (MIT) 1.17.0 = SQLite compiled to WebAssembly. */
importScripts("/sql/sql-wasm.js");
const ready = initSqlJs({ locateFile: (f) => "/sql/" + f });

const MAX_ROWS = 200;

function run(SQL, setup, query) {
  const db = new SQL.Database();
  try {
    db.exec(setup);
    const sets = db.exec(query);
    // The last statement that returned rows is the answer.
    const last = sets[sets.length - 1];
    return last
      ? { columns: last.columns, rows: last.values.slice(0, MAX_ROWS), total: last.values.length }
      : { columns: [], rows: [], total: 0 };
  } finally {
    db.close();
  }
}

self.onmessage = async ({ data }) => {
  const { id, setup, query, solution } = data;
  let SQL;
  try {
    SQL = await ready;
  } catch {
    self.postMessage({ id, loadError: true });
    return;
  }
  // Lets the page start its timeout only once the engine has downloaded.
  self.postMessage({ id, started: true });
  try {
    const expected = run(SQL, setup, solution);
    self.postMessage({ id, result: run(SQL, setup, query), expected });
  } catch (err) {
    self.postMessage({ id, error: String((err && err.message) || err) });
  }
};
