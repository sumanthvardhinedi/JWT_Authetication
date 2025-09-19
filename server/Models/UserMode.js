const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const UserSchema = new mongoose.Schema({
    email: { type: String, required: [true,"email is required"], unique: true },
    password: { type: String, required: [true,"password is required"] }
}, { timestamps: true });    



userSchema.pre("save", async function (next) {
    const salt = await bcrypt.genSalt();
    this.password = await bcrypt.hash(this.password, salt);
    next
});


userSchema.statics.login = async function({email,password}){
    const user = await this.findOne({email});
    if(user){
        const auth = await bcrypt.compare(password,user.password);
        if(auth){
            return user;
        }
        throw Error("incorrect password");
    }
    throw Error("incorrect email");
}
mongoose.exports = mongoose.model("Users", UserSchema);