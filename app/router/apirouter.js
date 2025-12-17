const express = require ("express")

const router = express.Router();
const apiController = require ("../controller/apicontroller")




router.post("/demo",apiController.createUser);
router.get("/health",apiController.checkhealth)
router.get("/demo",apiController.userList)
router.get("/demo/search",apiController.searchUser)



module.exports = router;