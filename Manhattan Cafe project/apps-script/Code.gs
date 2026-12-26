const SPREADSHEET_ID = "1h464ViGUinzwmbgIgzyy_u0QSiloTRV7FDpP1vQCvcg";
const SHEET_NAME = "Pesanan";
const HEADERS = [
  "no",
  "nama yang memesan",
  "pesanan",
  "pembayaran (via qris atau cash)",
  "catatan opsional",
  "no meja",
  "total harga",
  "waktu pesanan"
];

function setupOrdersSheet() {
  getOrdersSheet_();
}

function doPost(event) {
  try {
    return jsonResponse_(saveOrder_(parseRequest_(event)));
  } catch (error) {
    return jsonResponse_({
      success: false,
      error: error && error.message ? error.message : "Pesanan gagal disimpan."
    });
  }
}

function doGet(event) {
  const callback = event && event.parameter ? event.parameter.callback : "";
  if (!isValidCallback_(callback)) {
    return jsonResponse_({ success: false, error: "Nama callback tidak valid." });
  }

  try {
    if (event.parameter.action === "orders") {
      return jsonpResponse_(callback, listOrders_(event.parameter.adminPin));
    }
    if (event.parameter.action === "deleteOrder") {
      return jsonpResponse_(callback, deleteOrder_(
        event.parameter.adminPin,
        event.parameter.rowIndex,
        event.parameter.orderNumber
      ));
    }
    return jsonpResponse_(callback, saveOrder_(parseRequest_(event)));
  } catch (error) {
    return jsonpResponse_(callback, {
      success: false,
      error: error && error.message ? error.message : "Pesanan gagal disimpan."
    });
  }
}

function saveOrder_(request) {
  const order = validateOrder_(request);
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);

  try {
    const sheet = getOrdersSheet_();
    const lastRow = sheet.getLastRow();
    const existingNumbers = lastRow > 1
      ? sheet.getRange(2, 1, lastRow - 1, 1).getValues()
      : [];
    const orderNumber = existingNumbers.reduce(function (maximum, row) {
      const value = Number(row[0]);
      return Number.isSafeInteger(value) && value > maximum ? value : maximum;
    }, 0) + 1;
    const orderText = order.items.map(function (item) {
      return item.name +
        (item.variant ? " (" + item.variant + ")" : "") +
        " x " + item.quantity;
    }).join("\n");

    sheet.appendRow([
      orderNumber,
      safeCellText_(order.name),
      safeCellText_(orderText),
      order.paymentMethod,
      safeCellText_(order.note),
      order.tableNumber,
      order.total,
      new Date()
    ]);

    return { success: true, orderNumber: orderNumber };
  } finally {
    lock.releaseLock();
  }
}

function deleteOrder_(adminPin, rowIndexValue, orderNumber) {
  requireAdminPin_(adminPin);

  const rowIndex = Number(rowIndexValue);
  if (!Number.isSafeInteger(rowIndex) || rowIndex < 2) {
    throw new Error("Baris pesanan tidak valid.");
  }
  if (typeof orderNumber !== "string" || !orderNumber) {
    throw new Error("Nomor pesanan tidak valid.");
  }

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(SHEET_NAME);
    if (!sheet || rowIndex > sheet.getLastRow()) {
      throw new Error("Pesanan sudah berubah atau tidak ditemukan. Segarkan daftar pesanan.");
    }
    const currentOrderNumber = String(sheet.getRange(rowIndex, 1).getValue());
    if (currentOrderNumber !== orderNumber) {
      throw new Error("Data pesanan sudah berubah. Segarkan daftar sebelum menghapus.");
    }
    sheet.deleteRow(rowIndex);
    return { success: true, deleted: true, orderNumber: orderNumber };
  } finally {
    lock.releaseLock();
  }
}

function listOrders_(adminPin) {
  requireAdminPin_(adminPin);

  const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
  const sheet = spreadsheet.getSheetByName(SHEET_NAME);
  if (!sheet) {
    throw new Error("Tab Pesanan belum dibuat. Jalankan setupOrdersSheet terlebih dahulu.");
  }
  if (sheet.getLastRow() < 2) {
    return { success: true, orders: [] };
  }

  const lastRow = sheet.getLastRow();
  const firstRow = Math.max(2, lastRow - 499);
  const rows = sheet.getRange(firstRow, 1, lastRow - firstRow + 1, HEADERS.length).getValues();
  const orders = rows.map(function (row, index) {
    const createdAt = row[7] instanceof Date ? row[7].toISOString() : "";
    return {
      orderNumber: row[0],
      rowIndex: firstRow + index,
      name: row[1],
      items: row[2],
      paymentMethod: row[3],
      note: row[4],
      tableNumber: row[5],
      total: Number(row[6]) || 0,
      createdAt: createdAt
    };
  }).reverse();

  return { success: true, orders: orders };
}

function requireAdminPin_(adminPin) {
  const expectedPin = PropertiesService.getScriptProperties().getProperty("ADMIN_PIN");
  if (!expectedPin) {
    throw new Error("PIN admin belum diatur pada Script Properties Apps Script.");
  }
  if (typeof adminPin !== "string" || adminPin !== expectedPin) {
    throw new Error("PIN admin salah.");
  }
}

function isValidCallback_(callback) {
  return typeof callback === "string" &&
    /^[A-Za-z_$][0-9A-Za-z_$]{0,80}$/.test(callback);
}

function parseRequest_(event) {
  if (!event || !event.parameter || !event.parameter.payload) {
    throw new Error("Data pesanan tidak ditemukan.");
  }
  return JSON.parse(event.parameter.payload);
}

function validateOrder_(request) {
  if (!request || typeof request !== "object") {
    throw new Error("Format pesanan tidak valid.");
  }

  const name = cleanText_(request.name, 100);
  if (!name) {
    throw new Error("Nama pemesan wajib diisi.");
  }
  const note = cleanText_(request.note || "", 500);
  const tableNumber = Number(request.tableNumber);
  if (!Number.isSafeInteger(tableNumber) || tableNumber < 1) {
    throw new Error("Nomor meja harus berupa bilangan bulat positif.");
  }
  const total = Number(request.total);
  if (!Number.isSafeInteger(total) || total < 0) {
    throw new Error("Total harga pesanan tidak valid.");
  }
  const paymentMethod = request.paymentMethod;
  if (paymentMethod !== "Cash" && paymentMethod !== "QRIS") {
    throw new Error("Metode pembayaran harus Cash atau QRIS.");
  }
  if (!Array.isArray(request.items) || request.items.length === 0 || request.items.length > 50) {
    throw new Error("Daftar pesanan kosong atau jumlah item tidak valid.");
  }

  const items = request.items.map(function (item) {
    if (!item || typeof item !== "object") {
      throw new Error("Data item pesanan tidak valid.");
    }
    const itemName = cleanText_(item.name, 100);
    if (!itemName) {
      throw new Error("Nama item pesanan wajib diisi.");
    }
    const variant = cleanText_(item.variant || "", 100);
    const quantity = Number(item.quantity);
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 99) {
      throw new Error("Jumlah item harus antara 1 dan 99.");
    }
    return { name: itemName, variant: variant, quantity: quantity };
  });

  return {
    name: name,
    note: note,
    tableNumber: tableNumber,
    total: total,
    paymentMethod: paymentMethod,
    items: items
  };
}

function cleanText_(value, maxLength) {
  if (typeof value !== "string") {
    throw new Error("Format teks pesanan tidak valid.");
  }
  const text = value.replace(/[\u0000-\u001f\u007f]/g, " ").trim();
  if (text.length > maxLength) {
    throw new Error("Teks pesanan melebihi batas karakter.");
  }
  return text;
}

function safeCellText_(value) {
  return /^[=+\-@]/.test(value) ? "'" + value : value;
}

function getOrdersSheet_() {
  const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
  let sheet = spreadsheet.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = spreadsheet.insertSheet(SHEET_NAME);
  }

  // Repair the header row in place while preserving all existing order rows.
  sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
  sheet.setFrozenRows(1);
  formatOrdersSheet_(sheet);
  return sheet;
}

function formatOrdersSheet_(sheet) {
  const lastRow = Math.max(sheet.getLastRow(), 1);
  const tableRange = sheet.getRange(1, 1, lastRow, HEADERS.length);
  tableRange
    .setFontFamily("Comfortaa")
    .setVerticalAlignment("middle")
    .setWrap(true);

  sheet.getRange(1, 1, lastRow, 1).setHorizontalAlignment("left");
  sheet.getRange(2, 7, Math.max(lastRow - 1, 1), 1).setNumberFormat('"Rp" #,##0');
  sheet.getRange(2, 8, Math.max(lastRow - 1, 1), 1).setNumberFormat("dd MMM yyyy HH:mm");

  sheet.setColumnWidth(1, 60);
  sheet.setColumnWidth(2, 190);
  sheet.setColumnWidth(3, 300);
  sheet.setColumnWidth(4, 230);
  sheet.setColumnWidth(5, 240);
  sheet.setColumnWidth(6, 100);
  sheet.setColumnWidth(7, 150);
  sheet.setColumnWidth(8, 180);
  sheet.setFrozenRows(1);

  sheet.getBandings().forEach(function (banding) {
    banding.remove();
  });
  if (lastRow > 1) {
    tableRange.applyRowBanding(SpreadsheetApp.BandingTheme.LIGHT_GREY, true, false);
    const filter = sheet.getFilter();
    if (filter) filter.remove();
    tableRange.createFilter();
  }

  sheet.getRange(1, 1, 1, HEADERS.length)
    .setFontWeight("bold")
    .setFontColor("#ffffff")
    .setBackground("#49372f")
    .setHorizontalAlignment("center");
  sheet.getRange(1, 1).setHorizontalAlignment("left");
}

function jsonResponse_(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}

function jsonpResponse_(callback, data) {
  const json = JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026");
  return ContentService
    .createTextOutput(callback + "(" + json + ");")
    .setMimeType(ContentService.MimeType.JAVASCRIPT);
}