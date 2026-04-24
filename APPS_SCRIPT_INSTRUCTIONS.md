# Google Apps Script for Data Collection

Follow these steps to set up the data collection for password reset requests:

1. Open your Google Sheet: [https://docs.google.com/spreadsheets/d/1CZaA7TMna6sou8wIOHWwmzxhvyQq5aHXo8uhqxa_Ybk/edit](https://docs.google.com/spreadsheets/d/1CZaA7TMna6sou8wIOHWwmzxhvyQq5aHXo8uhqxa_Ybk/edit)
2. Go to **Extensions** > **Apps Script**.
3. Delete any code in the editor and paste the following:

```javascript
function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var data;
  
  try {
    // Try to parse JSON from the body
    data = JSON.parse(e.postData.contents);
  } catch (err) {
    // Fallback if content type was different
    data = e.parameter;
    if (!data.name) {
       // Extra fallback for certain fetch configurations
       try {
         data = JSON.parse(e.postData.contents);
       } catch(e2) {}
    }
  }
  
  var name = data.name || "Unknown";
  var kelas = data.kelas || "Unknown";
  var email = data.email || "Unknown";
  var timestamp = new Date();
  
  sheet.appendRow([timestamp, name, kelas, email]);
  
  return ContentService.createTextOutput(JSON.stringify({"status": "success"}))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet(e) {
  return ContentService.createTextOutput("Apps Script SMK LUAK Aktif!");
}
```

4. Click **Deploy** > **New deployment** (or **Manage deployments** then **Edit** to update).
5. Select type: **Web app**.
6. Description: `SMK Luak Email Reset Form`.
7. Execute as: **Me**.
8. Who has access: **Anyone**.
9. Click **Deploy**.
10. Copy the **Web app URL** provided.
11. Paste this URL into your website's environment variable or update the `scriptUrl` in `src/components/PasswordReset.tsx`.

### Troubleshooting
- If no data appears, ensure you have clicked **Deploy** and created a **New Version** if you edited the code.
- Ensure "Who has access" is strictly set to **Anyone** (not "Anyone with Google account").
- Check if the Google Sheet has been shared or if you are using the correct sheet.
