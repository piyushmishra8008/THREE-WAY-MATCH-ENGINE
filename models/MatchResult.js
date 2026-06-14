const mongoose =
require("mongoose");


const matchSchema =
new mongoose.Schema({

poNumber:{

type:String,

required:true,

unique:true

},

status:{

type:String,

enum:[

"matched",

"partially_matched",

"mismatch",

"insufficient_documents"

],

default:

"insufficient_documents"

},

reasons:[

String

],

poId:{

type:
mongoose.Schema.Types.ObjectId,

ref:
"Document"

},

grnIds:[

{

type:
mongoose.Schema.Types.ObjectId,

ref:
"Document"

}

],

invoiceIds:[

{

type:
mongoose.Schema.Types.ObjectId,

ref:
"Document"

}

]

},

{

timestamps:true

}

);


module.exports =

mongoose.model(

"MatchResult",

matchSchema

);