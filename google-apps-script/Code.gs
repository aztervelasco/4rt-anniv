/**
 * GOOGLE APPS SCRIPT BACKEND FOR 4TH ANNIVERSARY APP
 * Features:
 * - Stores uploaded photos directly in your Google Drive Folder
 * - Manages Albums and Memories across two Google Sheets tabs ('Albums' & 'Memories')
 * - Full JSON API for GET & POST
 */

// Your Google Drive Folder ID for storing photos
var FOLDER_ID = "1LEdwNyU43jdaUznRlNRbILAUNbXT3vi5";

// Default Initial Albums if sheet is brand new
var DEFAULT_ALBUMS = [
  {
    id: "album_2022",
    title: "Chapter 1: Where It All Began",
    description: "The sweetest beginnings, awkward smiles, and knowing I found my person.",
    year: "2022",
    coverUrl: "/images/photo1.jpg",
    createdAt: "2022-08-01T00:00:00.000Z"
  },
  {
    id: "album_2023",
    title: "Chapter 2: First Trips & Dates",
    description: "Out of town adventures, road trips, and endless laughter together.",
    year: "2023",
    coverUrl: "/images/photo2.jpg",
    createdAt: "2023-08-01T00:00:00.000Z"
  },
  {
    id: "album_2024",
    title: "Chapter 3: Coffee Dates & Comfort",
    description: "No plans needed, just our favorite coffee spots and quiet moments.",
    year: "2024",
    coverUrl: "/images/photo3.jpg",
    createdAt: "2024-08-01T00:00:00.000Z"
  },
  {
    id: "album_2025",
    title: "Chapter 4: Lanterns & Forever",
    description: "Our first lantern together, four years down and still choosing you every single time.",
    year: "2025",
    coverUrl: "/images/photo4.jpg",
    createdAt: "2025-08-01T00:00:00.000Z"
  }
];

// Initialize Sheets with proper tabs & headers
function setupDatabase() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  
  // 1. Setup 'Albums' Sheet
  var albumsSheet = ss.getSheetByName("Albums");
  if (!albumsSheet) {
    albumsSheet = ss.insertSheet("Albums");
  }
  if (albumsSheet.getLastRow() === 0) {
    albumsSheet.appendRow(["id", "title", "description", "year", "coverUrl", "createdAt"]);
    albumsSheet.getRange("A1:F1").setFontWeight("bold").setBackground("#ffe4e6");
    
    // Seed default albums
    for (var i = 0; i < DEFAULT_ALBUMS.length; i++) {
      var a = DEFAULT_ALBUMS[i];
      albumsSheet.appendRow([a.id, a.title, a.description, a.year, a.coverUrl, a.createdAt]);
    }
  }

  // 2. Setup 'Memories' Sheet
  var memoriesSheet = ss.getSheetByName("Memories");
  if (!memoriesSheet) {
    memoriesSheet = ss.insertSheet("Memories");
  }
  if (memoriesSheet.getLastRow() === 0) {
    memoriesSheet.appendRow([
      "id",
      "albumId",
      "photoUrl",
      "alt",
      "caption",
      "year",
      "hiddenNote",
      "signature",
      "aspectRatio",
      "createdAt"
    ]);
    memoriesSheet.getRange("A1:J1").setFontWeight("bold").setBackground("#ffe4e6");

    // Seed default initial memories
    var defaultMemories = [
      ["mem_1", "album_2022", "/images/photo1.jpg", "Where it all started", "Saan nag-start ang lahat", "2022", "The day I knew you'd be my favorite person to annoy forever.", "Danica & Azter", "aspect-[4/5]", "2022-08-01T00:00:00.000Z"],
      ["mem_2", "album_2023", "/images/photo2.jpg", "First trip out of town", "First out of town trip", "2023", "Eto yung time na nahihiya ka pang kumain ng madami na kasama ako HAHA.", "Danica & Azter", "aspect-square", "2023-08-01T00:00:00.000Z"],
      ["mem_3", "album_2024", "/images/photo3.jpg", "Coffee date", "Random dates & coffee", "2024", "No plans, no agenda, just us — still my favorite kind of date.", "Danica & Azter", "aspect-[4/5]", "2024-08-01T00:00:00.000Z"],
      ["mem_4", "album_2025", "/images/photo4.jpg", "Anniversary", "our first lantern <3", "2025", "Four years down. Still picking you, every single time.", "Danica & Azter", "aspect-square", "2025-08-01T00:00:00.000Z"]
    ];

    for (var j = 0; j < defaultMemories.length; j++) {
      memoriesSheet.appendRow(defaultMemories[j]);
    }
  }

  return { ss: ss, albumsSheet: albumsSheet, memoriesSheet: memoriesSheet };
}

// Upload base64 image helper to Google Drive
function saveImageToDrive(base64Data, prefix) {
  if (!base64Data || base64Data.indexOf("base64,") === -1) {
    return base64Data || "";
  }
  var parts = base64Data.split("base64,");
  var contentType = parts[0].split(":")[1].split(";")[0];
  var decodedData = Utilities.base64Decode(parts[1]);
  var extension = contentType.split("/")[1] || "jpg";
  if (extension === "jpeg") extension = "jpg";

  var fileName = (prefix || "photo") + "_" + new Date().getTime() + "." + extension;
  var blob = Utilities.newBlob(decodedData, contentType, fileName);

  var folder = DriveApp.getFolderById(FOLDER_ID);
  var file = folder.createFile(blob);

  // Set public view permission
  file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);

  // Direct fast CDN Google Drive preview link
  return "https://lh3.googleusercontent.com/d/" + file.getId();
}

// GET endpoint: Fetch all albums and memories
function doGet(e) {
  try {
    var db = setupDatabase();
    
    // Fetch Albums
    var albumRows = db.albumsSheet.getDataRange().getValues();
    var albums = [];
    for (var i = 1; i < albumRows.length; i++) {
      var aRow = albumRows[i];
      if (aRow[0]) {
        albums.push({
          id: String(aRow[0]),
          title: String(aRow[1] || ""),
          description: String(aRow[2] || ""),
          year: String(aRow[3] || ""),
          coverUrl: String(aRow[4] || ""),
          createdAt: String(aRow[5] || "")
        });
      }
    }

    // Fetch Memories
    var memoryRows = db.memoriesSheet.getDataRange().getValues();
    var memories = [];
    for (var j = 1; j < memoryRows.length; j++) {
      var mRow = memoryRows[j];
      if (mRow[0]) {
        memories.push({
          id: String(mRow[0]),
          albumId: String(mRow[1] || "album_2025"),
          src: String(mRow[2] || ""),
          alt: String(mRow[3] || "Anniversary Memory"),
          caption: String(mRow[4] || ""),
          year: String(mRow[5] || ""),
          hiddenNote: String(mRow[6] || ""),
          signature: String(mRow[7] || "Danica & Azter"),
          aspectRatio: String(mRow[8] || "aspect-square"),
          createdAt: String(mRow[9] || "")
        });
      }
    }

    return ContentService
      .createTextOutput(JSON.stringify({
        success: true,
        data: {
          albums: albums,
          memories: memories
        }
      }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ success: false, error: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// POST endpoint: Add Memory or Create/Edit Album
function doPost(e) {
  try {
    var db = setupDatabase();
    var payload = JSON.parse(e.postData.contents);
    var action = payload.action || "addMemory";

    // 1. Action: CREATE ALBUM
    if (action === "createAlbum") {
      var albumId = "album_" + new Date().getTime();
      var coverUrl = payload.coverBase64 ? saveImageToDrive(payload.coverBase64, "cover_" + albumId) : (payload.coverUrl || "/images/photo1.jpg");
      var title = payload.title || "New Album";
      var description = payload.description || "";
      var year = String(payload.year || new Date().getFullYear());
      var createdAt = new Date().toISOString();

      db.albumsSheet.appendRow([albumId, title, description, year, coverUrl, createdAt]);

      var newAlbum = {
        id: albumId,
        title: title,
        description: description,
        year: year,
        coverUrl: coverUrl,
        createdAt: createdAt
      };

      return ContentService
        .createTextOutput(JSON.stringify({ success: true, action: "createAlbum", data: newAlbum }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    // 2. Action: ADD MEMORY TO ALBUM (Default)
    var memoryId = "mem_" + new Date().getTime();
    var photoUrl = payload.imageBase64 ? saveImageToDrive(payload.imageBase64, "memory_" + memoryId) : (payload.src || "");
    var albumId = payload.albumId || "album_2025";
    var caption = payload.caption || "Special Memory";
    var year = String(payload.year || new Date().getFullYear());
    var hiddenNote = payload.hiddenNote || "";
    var signature = payload.signature || "Danica & Azter";
    var aspectRatio = payload.aspectRatio || "aspect-square";
    var createdAt = new Date().toISOString();

    db.memoriesSheet.appendRow([
      memoryId,
      albumId,
      photoUrl,
      caption,
      caption,
      year,
      hiddenNote,
      signature,
      aspectRatio,
      createdAt
    ]);

    var newMemory = {
      id: memoryId,
      albumId: albumId,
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
      .createTextOutput(JSON.stringify({ success: true, action: "addMemory", data: newMemory }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ success: false, error: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
