/**
 * Google Apps Script Web App for winkbox Orders.
 * Inserts every new order at Row 2 (right below the frozen header row),
 * shifting all older orders downwards automatically.
 *
 * Optional: Set a Script Property named `WEBHOOK_SECRET` in
 * Project Settings > Script Properties, and match it in `.env.local`
 * as `GOOGLE_SHEETS_SECRET`.
 */
function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(15000);

  try {
    var payload = JSON.parse(e.postData.contents || '{}');
    var expectedSecret =
      PropertiesService.getScriptProperties().getProperty('WEBHOOK_SECRET') || '';

    if (expectedSecret && payload.secret !== expectedSecret) {
      return ContentService.createTextOutput(
        JSON.stringify({ ok: false, error: 'Unauthorized' })
      ).setMimeType(ContentService.MimeType.JSON);
    }

    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName('Orders') || ss.getSheets()[0];
    var headers = payload.headers || [];
    var row = payload.row || [];

    // Initialize header row if sheet is empty
    if (sheet.getLastRow() === 0 && headers.length > 0) {
      sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
      sheet.setFrozenRows(1);
      sheet
        .getRange(1, 1, 1, headers.length)
        .setFontWeight('bold')
        .setBackground('#1C3454')
        .setFontColor('#FFFFFF');
    }

    // Insert new order at Row 2 so existing rows shift downwards
    if (row.length > 0) {
      sheet.insertRowBefore(2);
      sheet.getRange(2, 1, 1, row.length).setValues([row]);
      sheet.getRange(2, 1, 1, row.length).setFontWeight('normal').setBackground(null).setFontColor('#0F172A');
    }

    return ContentService.createTextOutput(
      JSON.stringify({ ok: true, rowInserted: 2 })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: err.message })
    ).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}
