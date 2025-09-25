import mngoose from "mongoose";
const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true,
        lowercase: true
    },
    useremail: {
        type: String,
        unique: true,
        lowercase: true,
        required: true
    },
    password: {
        type: String,
        required: true,
        min: 6
    }
},{timestamps: true});

//password hashing
userSchema.pre("save", async function (next) {
    if(this.isModified("password")) return next();

    this.password = bcrypt.hash(this.password, 10)
    next()
})

//comparing the stored password and user enter password
userSchema.methods.isPasswordCorrect = async function (password) {
    return await bcrypt.compare(password, this.password)
} 

//generate access token using jwt
userSchema.methods.generateAccessToken = function() {
    return jwt.sign(
        {
            _id: this._id,
            useremail: this.useremail,
            username: this.username           
        },
        process.env.ACCESS_TOKEN_SECRET,
        {
            expiresIn: process.env.ACCESS_TOKEN_EXPIRY
        }
    )
}

//generate refresh token using jwt
userSchema.methods.generateRefreshToken = function() {
    return jwt.sign(
        {
            _id: this._id
        },
        process.env.REFRESH_TOKEN_SECRET,
        {
            expiresIn: process.env.REFRESH_TOKEN_SECRET
        }
    )
}

const userModel = mongoose.model("user", userSchema);
export default userModel;