/**
 * Google Sheets lead receiver for the Trident admissions landing page.
 *
 * 1. Create a Google Sheet, then Extensions → Apps Script, paste this file.
 * 2. Project Settings → Script properties: add LEAD_SECRET = same value as LEAD_WEBHOOK_SECRET.
 * 3. Deploy → New deployment → Web app → Execute as: Me, Who has access: Anyone.
 * 4. Put the web app URL in LEAD_WEBHOOK_URL.
 */
const COLUMNS = [
  "submitted_at", "name", "mobile", "email", "state", "city", "programme", "consent",
  "utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "fbclid",
  "landing_page", "referrer",
];

function doPost(e) {
  const lead = JSON.parse(e.postData.contents);
  const secret = PropertiesService.getScriptProperties().getProperty("LEAD_SECRET");
  if (secret && lead.secret !== secret) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false })).setMimeType(ContentService.MimeType.JSON);
  }
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Leads")
    || SpreadsheetApp.getActiveSpreadsheet().insertSheet("Leads");
  if (sheet.getLastRow() === 0) sheet.appendRow(COLUMNS);
  sheet.appendRow(COLUMNS.map((c) => (lead[c] === undefined ? "" : lead[c])));
  return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
}
