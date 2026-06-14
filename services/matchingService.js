const Document =
require(
"../models/Document"
);

const MatchResult =
require(
"../models/MatchResult"
);



exports.runMatching =
async (
poNumber
)=>{

const docs =
await Document.find({

poNumber

});


const po =
docs.find(
d=>
d.documentType==="po"
);

const grns =
docs.filter(
d=>
d.documentType==="grn"
);

const invoices =
docs.filter(
d=>
d.documentType==="invoice"
);


let reasons=[];

let status=
"matched";


// duplicate po

const poCount=
docs.filter(
d=>
d.documentType==="po"
).length;


if(
poCount>1
){

reasons.push(
"duplicate_po"
);

}


if(
!po ||
grns.length===0 ||
invoices.length===0
){

status=
"insufficient_documents";

}
else{

const poItems=
new Map();

po.parsedData.items
.forEach(

i=>

poItems.set(

i.itemCode,

i.quantity

)

);


// GRN totals

const grnMap=
new Map();


grns.forEach(

g=>{

g.parsedData.items
.forEach(

item=>{

const qty=

grnMap.get(
item.itemCode
)

||0;


grnMap.set(

item.itemCode,

qty+
item.receivedQuantity

);

});

}

);


// Invoice totals

const invoiceMap=
new Map();


invoices.forEach(

inv=>{

inv.parsedData.items
.forEach(

item=>{

const qty=

invoiceMap.get(
item.itemCode
)

||0;


invoiceMap.set(

item.itemCode,

qty+
item.quantity

);

});

}

);


// compare

for(
const [
code,
poQty
]
of poItems
){

const grnQty=

grnMap.get(
code
)||0;

const invQty=

invoiceMap.get(
code
)||0;


// rule 1

if(
grnQty>
poQty
){

reasons.push(

"grn_qty_exceeds_po_qty"

);

}


// rule 2

if(
invQty>
grnQty
){

reasons.push(

"invoice_qty_exceeds_grn_qty"

);

}


// rule 3

if(
invQty>
poQty
){

reasons.push(

"invoice_qty_exceeds_po_qty"

);

}

}


// rule 4

invoices.forEach(

i=>{

if(

new Date(
i.parsedData.invoiceDate
)

>

new Date(
po.parsedData.poDate
)

){

reasons.push(

"invoice_date_after_po_date"

);

}

}

);


if(
reasons.length
){

status=
"mismatch";

}

}


await MatchResult
.findOneAndUpdate(

{

poNumber

},

{

poNumber,

status,

reasons,

poId:
po?._id,

grnIds:
grns.map(
g=>
g._id
),

invoiceIds:
invoices.map(
i=>
i._id
)

},

{

upsert:true,

new:true

}

);

};