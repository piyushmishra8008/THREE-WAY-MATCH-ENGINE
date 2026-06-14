const mongoose =
require("mongoose");


const documentSchema =
new mongoose.Schema({

documentType:{

type:String,

enum:[
"po",
"grn",
"invoice"
],

required:true

},

poNumber:{

type:String,

required:true

},

parsedData:{

type:Object,

required:true

},

filePath:{

type:String,

required:true

}

},

{

timestamps:true

}

);


module.exports =

mongoose.model(

"Document",

documentSchema

);