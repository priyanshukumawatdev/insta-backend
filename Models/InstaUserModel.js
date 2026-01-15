import mongoose from 'mongoose';


const UserSchema = mongoose.Schema({
  _id: Number,
  email: {
    type: String,
    required: [true,"Email is required"],
    unique:true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: [true,"Password is required"],
    maxlength: 10,
    minlength:5,
    trim: true
  },
  role: String,
  status: Number,
  info: String
});

const UserSchemaModel = mongoose.model('insta_user_collection',UserSchema);

export default UserSchemaModel;