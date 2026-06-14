const MatchResult =
require("../models/MatchResult");


// GET /match/:poNumber

exports.getMatchResult =
async (req,res,next)=>{

try{

const {
poNumber
}=req.params;

const result =
await MatchResult.findOne({

poNumber

});

if(!result){

return res.status(404).json({

success:false,

message:
"No match found"

});

}

res.json({

success:true,

data:result

});

}

catch(error){

next(error);

}

};