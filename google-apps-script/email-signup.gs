/**
 * Subharmonic Sessions — Google Sheets Email List Receiver
 *
 * Setup (one-time, ~60 seconds):
 * 1. Open your "Subharmonic Sessions Email List" Google Sheet.
 * 2. Click Extensions -> Apps Script.
 * 3. Delete any placeholder code and paste this entire file, then click Save.
 * 4. Click Deploy -> New deployment -> Select type: Web app.
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 5. Click Deploy, authorize when prompted, and copy the Web app URL
 *    (https://script.google.com/macros/s/.../exec).
 * 6. Paste that URL into src/data/siteConfig.ts (emailCapture.webhookUrl).
 */

function doGet() {
  return jsonResponse({ ok: true, service: 'subharmonic-sessions-email-list' });
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);

  try {
    var raw = e && e.postData && e.postData.contents ? e.postData.contents : '{}';
    var data = JSON.parse(raw);

    var email = String(data.email || '').trim().toLowerCase();
    var name = String(data.name || '').trim();
    var city = String(data.city || '').trim();
    var source = String(data.source || 'subharmonic-sessions-web').trim();

    if (!email || email.indexOf('@') === -1) {
      return jsonResponse({ ok: false, error: 'Invalid email address.' });
    }

    var sheet = SpreadsheetApp.openById('15EpmXD-Av-HLm6ObsdTDe6dlDWJeACJthwn-288ofoQ').getSheets()[0];

    if (sheet.getLastRow() === 0) {
      sheet.appendRow(['Timestamp', 'Email', 'Name', 'City', 'Source']);
    }

    var lastRow = sheet.getLastRow();
    if (lastRow > 1) {
      var existing = sheet.getRange(2, 2, lastRow - 1, 1).getValues();
      for (var i = 0; i < existing.length; i++) {
        if (String(existing[i][0] || '').trim().toLowerCase() === email) {
          return jsonResponse({ ok: true, duplicate: true });
        }
      }
    }

    sheet.appendRow([new Date(), email, name, city, source]);
    return jsonResponse({ ok: true, duplicate: false });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function jsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}
