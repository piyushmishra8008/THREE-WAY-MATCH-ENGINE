const fs = require("fs");

const ai = require("../config/gemini");


exports.parseDocument = async (
  filePath,
  documentType
) => {

  // Read uploaded file
  const fileContent =
  fs.readFileSync(
    filePath
  );

  let schema = "";


  if (
    documentType === "po"
  ) {

    schema = `
{
 "poNumber":"",
 "poDate":"",
 "vendorName":"",
 "items":[
   {
    "itemCode":"",
    "description":"",
    "quantity":0
   }
 ]
}
`;

  }

  else if (
    documentType === "grn"
  ) {

    schema = `
{
 "grnNumber":"",
 "poNumber":"",
 "grnDate":"",
 "items":[
   {
    "itemCode":"",
    "description":"",
    "receivedQuantity":0
   }
 ]
}
`;

  }

  else {

    schema = `
{
 "invoiceNumber":"",
 "poNumber":"",
 "invoiceDate":"",
 "items":[
   {
    "itemCode":"",
    "description":"",
    "quantity":0
   }
 ]
}
`;

  }


  const prompt = `

Extract structured JSON.

Document type:
${documentType}

Return ONLY valid JSON.

Required schema:

${schema}

If field missing return empty string.

`;



  const result =
  await ai.models.generateContent({

    model:
    "gemini-2.5-flash",

    contents: [

      {
        text: prompt
      },

      {
        inlineData: {
          mimeType:
          "application/pdf",

          data:
          fileContent.toString(
            "base64"
          )
        }

      }

    ]

  });


  console.log(
    "RAW GEMINI:"
  );

  console.log(
    result.text
  );


  let text =
  result.text;


  text =
  text
  .replace(
    /```json/g,
    ""
  )
  .replace(
    /```/g,
    ""
  )
  .trim();


  const parsed =
  JSON.parse(
    text
  );


  if (
    !parsed.poNumber
  ) {

    throw new Error(
      "Gemini failed to extract poNumber"
    );

  }


  return parsed;

};