/**
 * Ledger personal finance sync endpoint.
 * Create a Google Sheet, open Extensions > Apps Script, paste this file,
 * then deploy as a web app (execute as you; access: anyone with the link).
 * Keep the deployed URL private: it grants access to this sheet's ledger data.
 */
function doGet(e) {
  var action = (e.parameter.action || '').toLowerCase();
  var callback = e.parameter.callback || '';
  if (!/^[A-Za-z_$][\w$]*$/.test(callback)) return output_({ ok: false, error: 'Invalid callback' }, '');
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('LedgerData');
    if (!sheet) sheet = SpreadsheetApp.getActiveSpreadsheet().insertSheet('LedgerData');
    if (action === 'save') {
      var raw = e.parameter.payload;
      if (!raw || raw.length > 400000) throw new Error('Missing or oversized payload');
      var value = JSON.parse(raw);
      if (!Array.isArray(value.transactions) || !Array.isArray(value.loans)) throw new Error('Invalid ledger data');
      sheet.getRange('A1:B2').setValues([['updatedAt', new Date()], ['ledgerJson', JSON.stringify(value)]]);
      return output_({ ok: true }, callback);
    }
    if (action === 'load') {
      var saved = sheet.getRange('B2').getValue();
      return output_({ ok: true, data: saved ? JSON.parse(saved) : { transactions: [], loans: [] } }, callback);
    }
    return output_({ ok: false, error: 'Unknown action' }, callback);
  } catch (err) {
    return output_({ ok: false, error: String(err.message || err) }, callback);
  }
}

function output_(value, callback) {
  var json = JSON.stringify(value).replace(/</g, '\\u003c');
  var body = callback ? callback + '(' + json + ');' : json;
  return ContentService.createTextOutput(body).setMimeType(ContentService.MimeType.JAVASCRIPT);
}

