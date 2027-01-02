import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { signLicenseJwt } from './crypto.mjs';

const PRODUCT_PREFIX = {
  COUPLE_HUB: 'CPH',
  GRIM_ILGI: 'GRM',
  DISCIPLE: 'DSC',
  CAWOON: 'CWN',
  LATERITE: 'LTR',
};

export function maskTenantName(name) {
  const s = String(name || '').trim();
  if (!s) return '***';
  if (s.length <= 2) return `${s[0]}*`;
  if (s.length <= 5) return `${s.slice(0, 2)}${'*'.repeat(s.length - 2)}`;
  return `${s.slice(0, 3)}${'*'.repeat(Math.min(4, s.length - 4))}${s.slice(-1)}`;
}

export function computeEffectiveStatus(row, now = new Date()) {
  if (row.status === 'SUSPENDED') return 'SUSPENDED';
  if (
    row.plan_type === 'FREE_FOREVER' ||
    row.plan_type === 'PERPETUAL_GRANT' ||
    row.plan_type === 'LIFETIME_STORE' ||
    !row.expires_at
  ) {
    return 'ACTIVE';
  }
  const exp = new Date(row.expires_at);
  if (now <= exp) {
    return row.plan_type === 'TRIAL_60D' ? 'TRIAL' : 'ACTIVE';
  }
  const graceEnd = new Date(exp.getTime() + (Number(row.grace_days) || 0) * 86400_000);
  if (now <= graceEnd) return 'GRACE_PERIOD';
  return 'EXPIRED';
}

export function addPeriod(baseDate, unit, count = 1) {
  const d = new Date(baseDate.getTime());
  if (unit === 'DAY') {
    d.setUTCDate(d.getUTCDate() + count);
  } else if (unit === 'MONTH') {
    d.setUTCMonth(d.getUTCMonth() + count);
  } else if (unit === 'YEAR') {
    d.setUTCFullYear(d.getUTCFullYear() + count);
  }
  return d;
}

function generateLicenseKey(productCode, year = new Date().getUTCFullYear()) {
  const prefix = PRODUCT_PREFIX[productCode] || 'DMK';
  const rand = crypto.randomBytes(4).toString('hex').toUpperCase().slice(0, 6);
  return `${prefix}-${year}-${rand}`;
}

export class LicenseHubStore {
  constructor(dbPath, keyPair) {
    fs.mkdirSync(path.dirname(dbPath), { recursive: true });
    this.dbPath = dbPath;
    this.keyPair = keyPair;
    this.db = new DatabaseSync(dbPath);
    this.db.exec('PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON;');
    this.#initSchema();
    this.#seedProducts();
  }

  close() {
    this.db.close();
  }

  #initSchema() {
    this.db.exec(`
      CREATE TABLE IF NOT EXISTS products (
        product_code TEXT PRIMARY KEY,
        display_name TEXT NOT NULL,
        billing_mode TEXT NOT NULL,
        default_trial_days INTEGER NOT NULL DEFAULT 0,
        is_active INTEGER NOT NULL DEFAULT 1
      );

      CREATE TABLE IF NOT EXISTS licenses (
        license_id INTEGER PRIMARY KEY AUTOINCREMENT,
        license_key TEXT NOT NULL UNIQUE,
        product_code TEXT NOT NULL REFERENCES products(product_code),
        scope_type TEXT NOT NULL,
        external_tenant_id TEXT NOT NULL,
        parent_tenant_id TEXT NULL,
        tenant_name TEXT NOT NULL,
        plan_type TEXT NOT NULL,
        status TEXT NOT NULL,
        started_at TEXT NOT NULL,
        expires_at TEXT NULL,
        grace_days INTEGER NOT NULL DEFAULT 7,
        grant_reason TEXT NULL,
        entitlements_json TEXT NULL,
        version INTEGER NOT NULL DEFAULT 1,
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL,
        UNIQUE (product_code, scope_type, external_tenant_id)
      );

      CREATE INDEX IF NOT EXISTS idx_licenses_product_parent
        ON licenses (product_code, parent_tenant_id);
      CREATE INDEX IF NOT EXISTS idx_licenses_status_expires
        ON licenses (status, expires_at);

      CREATE TABLE IF NOT EXISTS license_payments (
        payment_id INTEGER PRIMARY KEY AUTOINCREMENT,
        license_id INTEGER NOT NULL REFERENCES licenses(license_id),
        billing_provider TEXT NOT NULL DEFAULT 'MANUAL',
        payment_method TEXT NOT NULL,
        pg_status TEXT NOT NULL DEFAULT 'CONFIRMED',
        external_payment_id TEXT NULL,
        pg_receipt_url TEXT NULL,
        amount_krw INTEGER NOT NULL DEFAULT 0,
        period_unit TEXT NOT NULL,
        period_count INTEGER NOT NULL DEFAULT 1,
        payer_name TEXT NULL,
        receipt_memo TEXT NULL,
        paid_at TEXT NOT NULL,
        confirmed_by TEXT NOT NULL DEFAULT 'dreamik-local',
        created_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS license_audit_logs (
        audit_id INTEGER PRIMARY KEY AUTOINCREMENT,
        license_id INTEGER NULL,
        action_type TEXT NOT NULL,
        before_json TEXT NULL,
        after_json TEXT NULL,
        reason TEXT NULL,
        acted_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS publish_history (
        publish_id INTEGER PRIMARY KEY AUTOINCREMENT,
        target TEXT NOT NULL,
        license_count INTEGER NOT NULL,
        snapshot_sha256 TEXT NOT NULL,
        status TEXT NOT NULL,
        detail TEXT NULL,
        published_at TEXT NOT NULL
      );
    `);
  }

  #seedProducts() {
    const stmt = this.db.prepare(`
      INSERT OR IGNORE INTO products (product_code, display_name, billing_mode, default_trial_days, is_active)
      VALUES (?, ?, ?, ?, 1)
    `);
    const defaults = [
      ['COUPLE_HUB', 'Couple Hub', 'LIFETIME_STORE', 0],
      ['GRIM_ILGI', '그림일기 (Grim-Ilgi)', 'LIFETIME_STORE', 0],
      ['DISCIPLE', 'Disciple', 'SUBSCRIPTION', 60],
      ['CAWOON', 'Cawoon (카운)', 'SUBSCRIPTION', 0],
      ['LATERITE', 'Laterite v1', 'CONTRACT', 0],
    ];
    for (const row of defaults) {
      stmt.run(...row);
    }
  }

  listProducts() {
    return this.db.prepare('SELECT * FROM products ORDER BY product_code').all();
  }

  listLicenses({ productCode, status, q } = {}) {
    const rows = this.db.prepare('SELECT * FROM licenses ORDER BY updated_at DESC, license_id DESC').all();
    const now = new Date();
    const search = (q || '').trim().toLowerCase();

    return rows
      .map((row) => ({
        ...row,
        effective_status: computeEffectiveStatus(row, now),
      }))
      .filter((row) => {
        if (productCode && productCode !== 'ALL' && row.product_code !== productCode) return false;
        if (status && status !== 'ALL' && row.effective_status !== status) return false;
        if (search) {
          const hay = `${row.license_key} ${row.tenant_name} ${row.external_tenant_id} ${row.parent_tenant_id || ''}`.toLowerCase();
          if (!hay.includes(search)) return false;
        }
        return true;
      });
  }

  getLicenseById(id) {
    const row = this.db.prepare('SELECT * FROM licenses WHERE license_id = ?').get(Number(id));
    if (!row) return null;
    return { ...row, effective_status: computeEffectiveStatus(row) };
  }

  issueLicense(input) {
    const now = new Date();
    const nowIso = now.toISOString();
    const productCode = String(input.productCode || '').toUpperCase();
    const scopeType = String(input.scopeType || '').toUpperCase();
    const externalTenantId = String(input.externalTenantId || '').trim();
    const parentTenantId = input.parentTenantId ? String(input.parentTenantId).trim() : null;
    const tenantName = String(input.tenantName || '').trim();
    const planType = String(input.planType || 'TRIAL_60D').toUpperCase();
    const graceDays = Number.isFinite(Number(input.graceDays)) ? Number(input.graceDays) : 7;
    const grantReason = input.grantReason ? String(input.grantReason).trim() : null;

    if (!productCode || !scopeType || !externalTenantId || !tenantName) {
      throw new Error('productCode, scopeType, externalTenantId, tenantName are required.');
    }

    let expiresAt = null;
    let initialStatus = 'ACTIVE';
    if (planType === 'TRIAL_60D') {
      expiresAt = addPeriod(now, 'DAY', 60).toISOString();
      initialStatus = 'TRIAL';
    } else if (planType === 'MONTHLY') {
      expiresAt = addPeriod(now, 'MONTH', Number(input.periodCount) || 1).toISOString();
    } else if (planType === 'YEARLY') {
      expiresAt = addPeriod(now, 'YEAR', Number(input.periodCount) || 1).toISOString();
    } else if (
      planType === 'PERPETUAL_GRANT' ||
      planType === 'LIFETIME_STORE' ||
      planType === 'FREE_FOREVER'
    ) {
      expiresAt = null;
    } else {
      throw new Error(`Unsupported planType: ${planType}`);
    }

    const licenseKey = input.licenseKey
      ? String(input.licenseKey).trim().toUpperCase()
      : generateLicenseKey(productCode, now.getUTCFullYear());

    const result = this.db
      .prepare(`
        INSERT INTO licenses (
          license_key, product_code, scope_type, external_tenant_id, parent_tenant_id,
          tenant_name, plan_type, status, started_at, expires_at, grace_days,
          grant_reason, entitlements_json, version, created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?)
      `)
      .run(
        licenseKey,
        productCode,
        scopeType,
        externalTenantId,
        parentTenantId,
        tenantName,
        planType,
        initialStatus,
        nowIso,
        expiresAt,
        graceDays,
        grantReason,
        input.entitlements ? JSON.stringify(input.entitlements) : null,
        nowIso,
        nowIso
      );

    const created = this.getLicenseById(result.lastInsertRowid);

    // Record initial payment/grant entry when paid, store lifetime, or perpetual grant
    if (
      planType === 'MONTHLY' ||
      planType === 'YEARLY' ||
      planType === 'PERPETUAL_GRANT' ||
      planType === 'LIFETIME_STORE'
    ) {
      const isGrant = planType === 'PERPETUAL_GRANT';
      const isStoreLifetime = planType === 'LIFETIME_STORE';
      const provider = isGrant
        ? 'GRANT'
        : String(input.billingProvider || (isStoreLifetime ? 'GOOGLE_PLAY' : 'MANUAL')).toUpperCase();
      const method = isGrant
        ? 'GRANT_FREE'
        : String(input.paymentMethod || (isStoreLifetime ? 'STORE_PAID_APP' : 'BANK_TRANSFER')).toUpperCase();
      const unit =
        isGrant || isStoreLifetime ? 'PERPETUAL' : planType === 'YEARLY' ? 'YEAR' : 'MONTH';

      this.db
        .prepare(`
          INSERT INTO license_payments (
            license_id, billing_provider, payment_method, pg_status,
            external_payment_id, pg_receipt_url, amount_krw, period_unit,
            period_count, payer_name, receipt_memo, paid_at, confirmed_by, created_at
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `)
        .run(
          created.license_id,
          provider,
          method,
          'CONFIRMED',
          input.externalPaymentId || null,
          input.pgReceiptUrl || null,
          isGrant ? 0 : Number(input.amountKrw) || 0,
          unit,
          Number(input.periodCount) || 1,
          input.payerName || tenantName,
          grantReason || input.receiptMemo || null,
          nowIso,
          'dreamik-local',
          nowIso
        );
    }

    this.#logAudit(
      created.license_id,
      planType === 'PERPETUAL_GRANT'
        ? 'GRANT_PERPETUAL'
        : planType === 'LIFETIME_STORE'
          ? 'ISSUE_LIFETIME_STORE'
          : planType === 'TRIAL_60D'
            ? 'ISSUE_TRIAL'
            : 'ISSUE',
      null,
      created,
      grantReason || input.receiptMemo || `Issued ${planType}`
    );

    return created;
  }

  extendLicense(licenseId, input) {
    const before = this.getLicenseById(licenseId);
    if (!before) throw new Error('License not found.');

    const now = new Date();
    const nowIso = now.toISOString();
    const periodUnit = String(input.periodUnit || 'MONTH').toUpperCase();
    const periodCount = Math.max(1, Number(input.periodCount) || 1);

    let nextPlanType = before.plan_type;
    let nextExpiresAt = before.expires_at;

    if (periodUnit === 'PERPETUAL') {
      nextPlanType = 'PERPETUAL_GRANT';
      nextExpiresAt = null;
    } else {
      const currentExp = before.expires_at ? new Date(before.expires_at) : now;
      const anchor = currentExp > now ? currentExp : now;
      nextExpiresAt = addPeriod(anchor, periodUnit, periodCount).toISOString();
      nextPlanType = periodUnit === 'YEAR' ? 'YEARLY' : 'MONTHLY';
    }

    this.db
      .prepare(`
        UPDATE licenses
        SET plan_type = ?, status = 'ACTIVE', expires_at = ?,
            grant_reason = COALESCE(?, grant_reason),
            version = version + 1, updated_at = ?
        WHERE license_id = ?
      `)
      .run(
        nextPlanType,
        nextExpiresAt,
        input.grantReason ? String(input.grantReason).trim() : null,
        nowIso,
        before.license_id
      );

    this.db
      .prepare(`
        INSERT INTO license_payments (
          license_id, billing_provider, payment_method, pg_status,
          external_payment_id, pg_receipt_url, amount_krw, period_unit,
          period_count, payer_name, receipt_memo, paid_at, confirmed_by, created_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `)
      .run(
        before.license_id,
        periodUnit === 'PERPETUAL' ? 'GRANT' : String(input.billingProvider || 'MANUAL').toUpperCase(),
        periodUnit === 'PERPETUAL' ? 'GRANT_FREE' : String(input.paymentMethod || 'BANK_TRANSFER').toUpperCase(),
        'CONFIRMED',
        input.externalPaymentId || null,
        input.pgReceiptUrl || null,
        periodUnit === 'PERPETUAL' ? 0 : Number(input.amountKrw) || 0,
        periodUnit,
        periodCount,
        input.payerName || before.tenant_name,
        input.receiptMemo || input.grantReason || null,
        nowIso,
        'dreamik-local',
        nowIso
      );

    const after = this.getLicenseById(before.license_id);
    this.#logAudit(
      before.license_id,
      periodUnit === 'PERPETUAL' ? 'GRANT_PERPETUAL' : 'EXTEND',
      before,
      after,
      input.receiptMemo || input.grantReason || `Extended ${periodCount} ${periodUnit}`
    );
    return after;
  }

  setSuspended(licenseId, suspend, reason = '') {
    const before = this.getLicenseById(licenseId);
    if (!before) throw new Error('License not found.');
    const nowIso = new Date().toISOString();
    const nextStatus = suspend ? 'SUSPENDED' : before.plan_type === 'TRIAL_60D' ? 'TRIAL' : 'ACTIVE';

    this.db
      .prepare(`
        UPDATE licenses
        SET status = ?, version = version + 1, updated_at = ?
        WHERE license_id = ?
      `)
      .run(nextStatus, nowIso, before.license_id);

    const after = this.getLicenseById(before.license_id);
    this.#logAudit(
      before.license_id,
      suspend ? 'SUSPEND' : 'REACTIVATE',
      before,
      after,
      reason || (suspend ? 'Suspended by admin' : 'Reactivated by admin')
    );
    return after;
  }

  signLicenseRow(row) {
    const effective = computeEffectiveStatus(row);
    const claims = {
      kid: this.keyPair.kid,
      licenseKey: row.license_key,
      product: row.product_code,
      scopeType: row.scope_type,
      tenantId: row.external_tenant_id,
      parentTenantId: row.parent_tenant_id,
      tenantName: row.tenant_name,
      planType: row.plan_type,
      status: effective,
      expiresAt: row.expires_at,
      graceDays: row.grace_days,
      version: row.version,
      issuedAt: new Date().toISOString(),
    };
    return {
      claims,
      token: signLicenseJwt(claims, this.keyPair),
    };
  }

  buildSignedSnapshot() {
    const now = new Date();
    const rows = this.db.prepare('SELECT * FROM licenses ORDER BY license_id ASC').all();
    const byLicenseKey = {};
    const byTenant = {};
    const lateriteByRegion = {};

    for (const row of rows) {
      const effective = computeEffectiveStatus(row, now);
      const { token } = this.signLicenseRow(row);

      byLicenseKey[row.license_key] = {
        licenseKey: row.license_key,
        product: row.product_code,
        scopeType: row.scope_type,
        tenantLabel: maskTenantName(row.tenant_name),
        planType: row.plan_type,
        status: effective,
        expiresAt: row.expires_at,
        graceDays: row.grace_days,
        version: row.version,
        kid: this.keyPair.kid,
      };

      const tenantKey = `${row.product_code}:${row.scope_type}:${row.external_tenant_id}`;
      byTenant[tenantKey] = {
        licenseKey: row.license_key,
        status: effective,
        planType: row.plan_type,
        expiresAt: row.expires_at,
        version: row.version,
        token,
      };

      if (row.product_code === 'LATERITE') {
        const regionCode = row.parent_tenant_id || row.external_tenant_id;
        if (!lateriteByRegion[regionCode]) lateriteByRegion[regionCode] = [];
        lateriteByRegion[regionCode].push({
          licenseKey: row.license_key,
          scopeType: row.scope_type,
          tenantId: row.external_tenant_id,
          tenantName: row.tenant_name,
          planType: row.plan_type,
          status: effective,
          expiresAt: row.expires_at,
          graceDays: row.grace_days,
          version: row.version,
          token,
        });
      }
    }

    const snapshot = {
      schemaVersion: 1,
      generatedAt: now.toISOString(),
      keyFingerprint: this.keyPair.fingerprint,
      jwks: { keys: [this.keyPair.jwk] },
      count: rows.length,
      byLicenseKey,
      byTenant,
      lateriteByRegion,
    };

    const json = JSON.stringify(snapshot, null, 2);
    const sha256 = crypto.createHash('sha256').update(json).digest('hex');
    return { snapshot, json, sha256 };
  }

  recordPublish({ target, licenseCount, sha256, status, detail }) {
    const nowIso = new Date().toISOString();
    this.db
      .prepare(`
        INSERT INTO publish_history (target, license_count, snapshot_sha256, status, detail, published_at)
        VALUES (?, ?, ?, ?, ?, ?)
      `)
      .run(target, licenseCount, sha256, status, detail || null, nowIso);
    this.#logAudit(null, 'PUBLISH_EDGE', null, { target, licenseCount, sha256, status }, detail || target);
  }

  getDashboardSummary() {
    const all = this.listLicenses();
    const now = new Date();
    const in14Days = new Date(now.getTime() + 14 * 86400_000);
    const monthStart = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1)).toISOString();

    const revenueRow = this.db
      .prepare(`
        SELECT COALESCE(SUM(amount_krw), 0) AS total_krw, COUNT(*) AS payment_count
        FROM license_payments
        WHERE paid_at >= ? AND pg_status = 'CONFIRMED'
      `)
      .get(monthStart);

    const lastPublish = this.db
      .prepare('SELECT * FROM publish_history ORDER BY publish_id DESC LIMIT 1')
      .get();

    const unpublishedRow = lastPublish
      ? this.db
          .prepare(
            "SELECT COUNT(*) AS cnt FROM license_audit_logs WHERE action_type != 'PUBLISH_EDGE' AND acted_at > ?"
          )
          .get(lastPublish.published_at)
      : this.db
          .prepare("SELECT COUNT(*) AS cnt FROM license_audit_logs WHERE action_type != 'PUBLISH_EDGE'")
          .get();

    return {
      totalLicenses: all.length,
      activeCount: all.filter((l) => l.effective_status === 'ACTIVE').length,
      trialCount: all.filter((l) => l.effective_status === 'TRIAL').length,
      perpetualCount: all.filter(
        (l) => l.plan_type === 'PERPETUAL_GRANT' || l.plan_type === 'LIFETIME_STORE'
      ).length,
      expiringSoonCount: all.filter(
        (l) => l.expires_at && new Date(l.expires_at) > now && new Date(l.expires_at) <= in14Days
      ).length,
      suspendedOrExpiredCount: all.filter(
        (l) => l.effective_status === 'EXPIRED' || l.effective_status === 'SUSPENDED'
      ).length,
      monthlyRevenueKrw: Number(revenueRow?.total_krw || 0),
      monthlyPaymentCount: Number(revenueRow?.payment_count || 0),
      unpublishedCount: Number(unpublishedRow?.cnt || 0),
      keyKid: this.keyPair.kid,
      keyFingerprint: this.keyPair.fingerprint,
      lastPublish: lastPublish || null,
    };
  }

  listPayments(limit = 50) {
    return this.db
      .prepare(`
        SELECT p.*, l.license_key, l.product_code, l.tenant_name
        FROM license_payments p
        JOIN licenses l ON l.license_id = p.license_id
        ORDER BY p.payment_id DESC
        LIMIT ?
      `)
      .all(limit);
  }

  listAuditLogs(limit = 50) {
    return this.db
      .prepare('SELECT * FROM license_audit_logs ORDER BY audit_id DESC LIMIT ?')
      .all(limit);
  }

  #logAudit(licenseId, actionType, beforeObj, afterObj, reason) {
    this.db
      .prepare(`
        INSERT INTO license_audit_logs (license_id, action_type, before_json, after_json, reason, acted_at)
        VALUES (?, ?, ?, ?, ?, ?)
      `)
      .run(
        licenseId,
        actionType,
        beforeObj ? JSON.stringify(beforeObj) : null,
        afterObj ? JSON.stringify(afterObj) : null,
        reason || null,
        new Date().toISOString()
      );
  }
}
