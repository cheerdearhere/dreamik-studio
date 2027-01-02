import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { ensureKeyPair, verifyLicenseJwt } from '../src/crypto.mjs';
import { LicenseHubStore } from '../src/db.mjs';

test('LicenseHubStore lifecycle: 60d trial, extend with PG-ready ledger, perpetual grant, Laterite isolation, Ed25519 verify', () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'dreamik-hub-test-'));
  try {
    const keyPair = ensureKeyPair(tmpDir);
    const store = new LicenseHubStore(path.join(tmpDir, 'test.db'), keyPair);

    // 1. Seeded 5 products
    assert.equal(store.listProducts().length, 5);

    // 2. Disciple 60-day trial
    const trial = store.issueLicense({
      productCode: 'DISCIPLE',
      scopeType: 'DEPARTMENT',
      externalTenantId: 'dept_youth_1',
      parentTenantId: 'church_1',
      tenantName: '시온성교회 청년부',
      planType: 'TRIAL_60D',
    });
    assert.equal(trial.effective_status, 'TRIAL');
    assert.ok(trial.license_key.startsWith('DSC-'));
    assert.ok(trial.expires_at);

    // 3. Extend 1 year with PG-ready metadata
    const extended = store.extendLicense(trial.license_id, {
      periodUnit: 'YEAR',
      periodCount: 1,
      amountKrw: 120000,
      billingProvider: 'MANUAL',
      paymentMethod: 'BANK_TRANSFER',
      receiptMemo: '2027 연간 입금 확인',
    });
    assert.equal(extended.effective_status, 'ACTIVE');
    assert.equal(extended.plan_type, 'YEARLY');
    assert.equal(extended.version, 2);

    // 4. Perpetual grant for under-resourced church
    const grant = store.issueLicense({
      productCode: 'DISCIPLE',
      scopeType: 'CHURCH',
      externalTenantId: 'church_small_9',
      tenantName: '작은마을교회',
      planType: 'PERPETUAL_GRANT',
      grantReason: '미자립교회 영구 지원 승인',
    });
    assert.equal(grant.effective_status, 'ACTIVE');
    assert.equal(grant.expires_at, null);

    // 5. Cawoon cafe monthly + suspend/reactivate
    const cafe = store.issueLicense({
      productCode: 'CAWOON',
      scopeType: 'CAFE_SHOP',
      externalTenantId: 'shop_hapjeong',
      tenantName: '달빛커피 합정점',
      planType: 'MONTHLY',
      amountKrw: 29000,
    });
    const suspended = store.setSuspended(cafe.license_id, true, '미납 정지');
    assert.equal(suspended.effective_status, 'SUSPENDED');
    const reactivated = store.setSuspended(cafe.license_id, false, '입금 재활성');
    assert.equal(reactivated.effective_status, 'ACTIVE');

    // 6. Laterite regional isolation
    store.issueLicense({
      productCode: 'LATERITE',
      scopeType: 'LOCAL_GOV_REGION',
      externalTenantId: 'farm_naju_01',
      parentTenantId: 'JEONNAM_NAJU',
      tenantName: '나주 배농장 1호',
      planType: 'YEARLY',
    });
    store.issueLicense({
      productCode: 'LATERITE',
      scopeType: 'LOCAL_GOV_REGION',
      externalTenantId: 'farm_gimje_01',
      parentTenantId: 'JEONBUK_GIMJE',
      tenantName: '김제 들녘농장',
      planType: 'YEARLY',
    });

    // 7. Couple Hub & Grim-Ilgi store-paid lifetime licenses
    const coupleLifetime = store.issueLicense({
      productCode: 'COUPLE_HUB',
      scopeType: 'COUPLE',
      externalTenantId: 'couple_88',
      tenantName: '민수♥지영 커플',
      planType: 'LIFETIME_STORE',
      billingProvider: 'GOOGLE_PLAY',
      paymentMethod: 'STORE_PAID_APP',
      externalPaymentId: 'GPA.3311-2222-3333-44444',
      amountKrw: 4900,
    });
    assert.equal(coupleLifetime.effective_status, 'ACTIVE');
    assert.equal(coupleLifetime.expires_at, null);
    assert.ok(coupleLifetime.license_key.startsWith('CPH-'));

    const diaryLifetime = store.issueLicense({
      productCode: 'GRIM_ILGI',
      scopeType: 'USER',
      externalTenantId: 'user_diary_01@example.com',
      tenantName: '그림일기 구매자',
      planType: 'LIFETIME_STORE',
      billingProvider: 'APP_STORE',
      paymentMethod: 'STORE_IAP',
      externalPaymentId: 'APPLE-TXN-9001',
      amountKrw: 3900,
    });
    assert.equal(diaryLifetime.effective_status, 'ACTIVE');
    assert.equal(diaryLifetime.expires_at, null);
    assert.ok(diaryLifetime.license_key.startsWith('GRM-'));

    // Dashboard unpublished count tracks mutations before publish
    const beforePub = store.getDashboardSummary();
    assert.ok(beforePub.unpublishedCount >= 7);
    assert.equal(beforePub.perpetualCount, 3);

    // 8. Build signed snapshot & verify Ed25519 JWT
    const { snapshot, sha256 } = store.buildSignedSnapshot();
    assert.equal(snapshot.count, 7);
    assert.equal(snapshot.lateriteByRegion.JEONNAM_NAJU.length, 1);
    assert.equal(snapshot.lateriteByRegion.JEONBUK_GIMJE.length, 1);

    store.recordPublish({
      target: 'local',
      licenseCount: snapshot.count,
      sha256,
      status: 'LOCAL_ONLY',
      detail: 'test publish',
    });
    assert.equal(store.getDashboardSummary().unpublishedCount, 0);

    // Public lookup must mask tenantName & omit internal grant_reason
    const pubGrant = snapshot.byLicenseKey[grant.license_key];
    assert.ok(pubGrant.tenantLabel.includes('*'));
    assert.equal('grant_reason' in pubGrant, false);

    // Verify Ed25519 JWT signature
    const tenantEntry = snapshot.byTenant['DISCIPLE:DEPARTMENT:dept_youth_1'];
    const verified = verifyLicenseJwt(tenantEntry.token, keyPair.publicKey);
    assert.equal(verified.valid, true);
    assert.equal(verified.payload.planType, 'YEARLY');
    assert.equal(verified.payload.status, 'ACTIVE');

    // Verify payments & immutable audit logs
    assert.ok(store.listPayments().length >= 3);
    assert.ok(store.listAuditLogs().length >= 6);

    store.close();
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});
