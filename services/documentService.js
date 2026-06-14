const Document =
require(
"../models/Document"
);



exports.createDocument =
async (

documentType,

parsedData,

filePath

)=>{

return await
Document.create({

documentType,

poNumber:
parsedData.poNumber,

parsedData,

filePath

});

};



exports.getDocument =
async (
id
)=>{

return await
Document.findById(
id
);

};



exports.getByPONumber =
async (
poNumber
)=>{

return await
Document.find({

poNumber

});

};