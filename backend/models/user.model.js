import mongoose from "mongoose";

const authUserSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
    },

    email: {
        type: String,
        required: true,
         unique: true,
    },

    mobile: {
        type: String,
        required: true,
        minlength: 10,
        maxlength: 10,
    },

    password: {
        type: String,
        required: true,
        minlength: 6,
    },

    products:[
        {
            type:mongoose.Schema.Types.ObjectId,
            ref:"product",
        },
    ],
},
{
    timestamps: true,
})

const UserModel = mongoose.model('user' , authUserSchema);

export default UserModel;