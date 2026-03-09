//While it shouldn't bring down the planet, PLEASE ensure you are happy with the logic in this file before executing it - it's less than 100 lines!

EMAIL_RECIPIENT = "sample@example.com";
EMAIL_SUBJECT = "My dot file";

function main() {
    var output = "graph CDT{ \n overlap=\"scale\";";
    var sheet = SpreadsheetApp.getActiveSheet();
    var data = sheet.getDataRange().getValues();
    var entries = "";
    for (var r =0; r< data.length; r++)
    {
      if (r < 2) {continue;}
      row = data[r];
      var student = row[0];
      Logger.log("Generating entries for "+student);
      var primary = row[3];
      var secondary = row[4];
      var tertiary = row[5];

      var node =  "  node [shape=\"rectangle\" style=\"filled\"] \""+student+"\";"
      output = output+"\n"+node;
      
      if (primary != "" && primary != "TBC")
      {
        entries = entries + "\n  \""+student+"\" -- \""+primary+"\" [style=\"bold\" weight=\"1\"];"
      }//
      if (secondary != "" && secondary != "TBC")
      {
        entries = entries + "\n  \""+student+"\" -- \""+secondary+"\" [style=\"\" weight=\"2\"];"
      }
      if (tertiary != "" && tertiary != "TBC")
      {
        entries = entries + "\n  \""+student+"\" -- \""+tertiary+"\" [style=\"dotted\" weight=\"3\"];"
      }
   }
    output = output + "\n  node [style=\"\"];";
    output = output + entries;
    output = output +"\n"+"}"
    send_email(output);
}

function send_email(text) {
  var recipient = EMAIL_RECIPIENT;
  var subject = EMAIL_SUBJECT;
  var body = text;
  MailApp.sendEmail(recipient, subject, body);
}
