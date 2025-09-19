const { register} = require("../Controllers/AuthControllers");
const { login } = require("../public/src/pages/login");
const router = require("express").Router();
router.post("/",checkUser);
router.post("/register", register);
router.post("/login", login);

module.exports = router;