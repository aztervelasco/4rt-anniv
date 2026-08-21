/**
 * GOOGLE APPS SCRIPT BACKEND FOR 4TH ANNIVERSARY APP
 * 
 * Instructions:
 * 1. Open Google Sheets (https://sheets.new) and create a new sheet (e.g. "4th Anniversary Database").
 * 2. In the top menu, go to: Extensions > Apps Script.
 * 3. Delete any code in the editor and paste this entire file content.
 * 4. Click "Deploy" > "New deployment".
 * 5. Select type: "Web app".
 * 6. Set:
 *    - Description: "Anniversary API"
 *    - Execute as: "Me" (your email)
 *    - Who has access: "Anyone"
 * 7. Click "Deploy", authorize permissions when prompted.
 * 8. Copy the generated "Web app URL" (ends with /exec) and paste it into your web app.
 */

// Your Google Drive Folder ID for storing photos
var FOLDER_ID = "1LEdwNyU43jdaUznRlNRbILAUNbXT3vi5";

// Initialize sheet headers if empty
function setupSheet() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  if (sheet.getLastRow() === 0) {
    sheet.appendRow([
      "id",
      "photoUrl",
      "alt",
      "caption",
      "year",
      "hiddenNote",
      "signature",
      "aspectRatio",
      "createdAt"
    ]);
    sheet.getRange("A1:I1").setFontWeight("bold").setBackground("#ffe4e6");
  }
  return sheet;
}

// GET endpoint: Fetch all memories
function doGet(e) {
  try {
    var sheet = setupSheet();
    var rows = sheet.getDataRange().getValues();
    var memories = [];

    // Skip header row
    for (var i = 1; i < rows.length; i++) {
      var row = rows[i];
      if (row[0]) { // If id exists
        memories.push({
          id: row[0],
          src: row[1],
          alt: row[2] || "Anniversary Memory",
          caption: row[3] || "",
          year: String(row[4] || ""),
          hiddenNote: row[5] || "",
          signature: row[6] || "Danica & Azter",
          aspectRatio: row[7] || "aspect-square",
          createdAt: row[8] || ""
        });
      }
    }

    return ContentService
      .createTextOutput(JSON.stringify({ success: true, data: memories }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ success: false, error: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// POST endpoint: Upload photo to Drive & save memory to Sheet
function doPost(e) {
  try {
    var sheet = setupSheet();
    var data = JSON.parse(e.postData.contents);

    var base64Data = data.imageBase64; // e.g. "data:image/jpeg;base64,..."
    var caption = data.caption || "Special Memory";
    var year = String(data.year || new Date().getFullYear());
    var hiddenNote = data.hiddenNote || "";
    var signature = data.signature || "Danica & Azter";
    var aspectRatio = data.aspectRatio || "aspect-square";
    var memoryId = "mem_" + new Date().getTime();
    var createdAt = new Date().toISOString();

    var photoUrl = "";

    // 1. Upload photo to Google Drive
    if (base64Data && base64Data.indexOf("base64,") > -1) {
      var parts = base64Data.split("base64,");
      var contentType = parts[0].split(":")[1].split(";")[0];
      var decodedData = Utilities.base64Decode(parts[1]);
      var extension = contentType.split("/")[1] || "jpg";
      if (extension === "jpeg") extension = "jpg";

      var fileName = "memory_" + memoryId + "." + extension;
      var blob = Utilities.newBlob(decodedData, contentType, fileName);

      var folder = DriveApp.getFolderById(FOLDER_ID);
      var file = folder.createFile(blob);

      // Make image accessible to anyone with the link
      file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);

      // Use Google's fast CDN direct link for embedding photos
      photoUrl = "https://lh3.googleusercontent.com/d/" + file.getId();
    } else if (data.src) {
      photoUrl = data.src;
    }

    // 2. Append memory to Google Sheet
    sheet.appendRow([
      memoryId,
      photoUrl,
      caption,
      caption,
      year,
      hiddenNote,
      signature,
      aspectRatio,
      createdAt
    ]);

    var savedMemory = {
      id: memoryId,
      src: photoUrl,
      alt: caption,
      caption: caption,
      year: year,
      hiddenNote: hiddenNote,
      signature: signature,
      aspectRatio: aspectRatio,
      createdAt: createdAt
    };

    return ContentService
      .createTextOutput(JSON.stringify({ success: true, data: savedMemory }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ success: false, error: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
