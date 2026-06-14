module.exports=

(
req,
res,
next
)=>{

const {

documentType

}=req.body;


const allowed=[

"po",

"grn",

"invoice"

];


if(

!allowed.includes(
documentType
)

){

return res
.status(400)
.json({

success:false,

message:

"Invalid documentType"

});

}


next();

};