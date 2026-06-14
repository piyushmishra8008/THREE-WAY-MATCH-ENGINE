const express =
require("express");

const router =
express.Router();

const upload =
require(
"../middleware/uploadMiddleware"
);

const validate =
require(
"../middleware/validateDocumentType"
);

const {

uploadDocument,

getDocument

}=require(
"../controllers/documentController"
);


router.post(

"/upload",

upload.single(
"file"
),

validate,

uploadDocument

);


router.get(

"/:id",

getDocument

);


module.exports =
router;