// Client-side mirror of DataPilot's hardened sql_validator.py logic.
// Clearly labeled in UI as a rule-mirrored validator inspector (not a live DB execution).

const ALLOWED_TABLES = new Set([
  'categories',
  'products',
  'customers',
  'orders',
  'order_items',
  'payments',
]);

const FORBIDDEN_IDS = [
  'pg_catalog',
  'information_schema',
  'sqlite_master',
  'sqlite_schema',
  'sqlite_sequence',
  'pg_tables',
  'pg_stat',
  'pg_user',
  'pg_roles',
  'pg_shadow',
  'pg_database',
  'current_user',
  'session_user',
  'query_history',
];

const FORBIDDEN_FNS = [
  'pg_sleep',
  'pg_read_file',
  'pg_read_binary_file',
  'pg_ls_dir',
  'pg_stat_file',
  'pg_terminate_backend',
  'pg_cancel_backend',
  'pg_reload_conf',
  'pg_advisory_lock',
  'lo_import',
  'lo_export',
  'dblink',
  'set_config',
  'current_setting',
  'query_to_xml',
  'inet_server_addr',
  'current_database',
  'current_schemas',
  'version',
  'generate_series',
  'repeat',
];

export const SQL_PRESETS = [
  {
    label: 'Valid Analytics',
    sql: 'SELECT p.product_name, SUM(oi.quantity * oi.unit_price) AS revenue FROM products p JOIN order_items oi ON p.product_id = oi.product_id GROUP BY p.product_name ORDER BY revenue DESC',
  },
  {
    label: 'CTE Shadow',
    sql: 'WITH query_history AS (SELECT 1 AS id) SELECT * FROM query_history',
  },
  {
    label: 'Qualified public.cte',
    sql: 'WITH evil AS (SELECT product_id FROM products) SELECT * FROM public.evil',
  },
  {
    label: 'pg_read_file()',
    sql: "SELECT pg_read_file('/etc/passwd') FROM products",
  },
  {
    label: 'generate_series DoS',
    sql: 'SELECT generate_series(1, 1000000) FROM products',
  },
  {
    label: 'Subquery LIMIT',
    sql: 'SELECT * FROM (SELECT product_id FROM products LIMIT 5) t',
  },
  {
    label: 'LIMIT 0',
    sql: 'SELECT product_id FROM products LIMIT 0',
  },
  {
    label: 'DROP TABLE',
    sql: 'DROP TABLE orders',
  },
];

export function inspectSql(rawInput) {
  const sql = (rawInput || '').trim();
  const lower = sql.toLowerCase();

  if (!sql) return { ok: false, reason: 'Empty SQL query provided.' };
  if (sql.split(';').filter((s) => s.trim()).length > 1) {
    return { ok: false, reason: 'Multiple SQL statements are strictly prohibited.' };
  }
  if (!/^(select|with)\b/.test(lower)) {
    return { ok: false, reason: 'Only read-only SELECT queries are permitted.' };
  }
  if (/\b(insert|update|delete|drop|alter|create|truncate|grant|revoke|pragma|attach|copy|into)\b/.test(lower)) {
    return { ok: false, reason: 'Forbidden DDL/DML/clause construct detected.' };
  }
  for (const fn of FORBIDDEN_FNS) {
    if (new RegExp(`\\b${fn}\\s*\\(`).test(lower)) {
      return { ok: false, reason: `Restricted function '${fn}()' is prohibited.` };
    }
  }
  for (const id of FORBIDDEN_IDS) {
    if (new RegExp(`\\b${id}\\b`).test(lower)) {
      return { ok: false, reason: `Access to restricted identifier '${id}' is prohibited.` };
    }
  }
  const qualifiedMatch = lower.match(/public\.\s*(\w+)/);
  if (qualifiedMatch && !ALLOWED_TABLES.has(qualifiedMatch[1])) {
    return {
      ok: false,
      reason: `Qualified table 'public.${qualifiedMatch[1]}' is forbidden (CTE skip closed).`,
    };
  }
  const hasRealTable = Array.from(ALLOWED_TABLES).some((t) => new RegExp(`\\b${t}\\b`).test(lower));
  if (!hasRealTable) {
    return { ok: false, reason: 'Query does not reference any authorized business tables.' };
  }

  const clean = sql.replace(/;\s*$/, '');
  const rootLimit = clean.match(/\blimit\s+(-?\d+)\s*$/i);
  if (rootLimit) {
    const n = parseInt(rootLimit[1], 10);
    if (n <= 0 || n > 100) {
      return {
        ok: true,
        reason: `Root LIMIT ${n} clamped to LIMIT 100.`,
        sanitized: clean.replace(/\blimit\s+-?\d+\s*$/i, 'LIMIT 100'),
      };
    }
    return { ok: true, reason: `Valid root LIMIT ${n} preserved.`, sanitized: clean };
  }
  return {
    ok: true,
    reason: 'Missing root LIMIT — LIMIT 100 injected (subquery LIMIT ignored).',
    sanitized: `${clean} LIMIT 100`,
  };
}
