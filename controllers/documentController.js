const Document =
require("../models/Document");

const {
parseDocument
} =
require("../services/parserService");

const {
runMatching
} =
require("../services/matchingService");


// POST /documents/upload

exports.uploadDocument =
async (req, res, next) => {

try {

const {
documentType
} = req.body;

if (!req.file) {

return res.status(400).json({

success:false,

message:
"File required"

});

}

const parsedData =
await parseDocument(

req.file.path,

documentType

);

const saved =
await Document.create({

documentType,

poNumber:
parsedData.poNumber,

parsedData,

filePath:
req.file.path

});


await runMatching(
parsedData.poNumber
);


res.status(201).json({

success:true,

message:
"Document uploaded",

data:saved

});

}

catch(error){

next(error);

}

};



// GET /documents/:id

exports.getDocument =
async (req,res,next)=>{

try{

const document =
await Document.findById(
req.params.id
);

if(!document){

return res.status(404).json({

success:false,

message:
"Document not found"

});

}

res.json({

success:true,

data:document

});

}

catch(error){

next(error);

}

};