
const UserModel = require("../Models/UserMode");
const jwrt = require("jsonwebtoken");
const maxAge = 3 * 24 * 60 * 60;
const createToken = (id) => {
    return jwrt.sign({ id }, "my super secret key", {
        expiresIn: maxAge
    });
}

const handleErrors = (err) => {
  let errors = { email: "", password: "" };

  if(err.message === "incorrect email"){
    errors.email = "That email is not registered";
  }

   if(err.password === "incorrect password"){
    errors.email = "That passsword is incorrect";
  }
  if (err.code === 11000) {
    errors.email = "That email is already registered";
    return errors;
  }

  if (err.message.includes("user validation failed")) {
    Object.values(err.errors).forEach(({ properties }) => {
      errors[properties.path] = properties.message;
    });
  }

  return errors;
};

module.exports.register = async (req, res,next) => {
     try{
        const {email,password} = req.body;
        const user = await UserModel.create(email,password);
        const token = createToken(user._id);

        res.cookie("jwt",token,{
            withCredentials:true,
            httpsOnly:false,
            maxAge:maxAge*2000
        });
        res.status(201).json({user:user._id});
    }catch(err){
        console.log(err);
        const errors = handleErrors(err);

        res.json({errors,created:false});
    }
};
module.exports.login = async (req, res,next) => {
    try{
        const {email,password} = req.body;
        const user = await UserModel.login({email,password});
        const token = createToken(user._id);

        res.cookie("jwt",token,{
            withCredentials:true,
            httpsOnly:false,
            maxAge:maxAge*2000
        });
        res.status(200).json({user:user._id});
    }catch(err){
        console.log(err);
        const errors = handleErrors(err);

        res.json({errors,created:false});
    }
   
};