const mongoose = require("mongoose")

const todo_schema = new mongoose.Schema({
    user:{
        type: mongoose.Schema.Types.ObjectId, ref: "User" 
    },
    content: {
        type: String,
        required: true
    }
}

)

module.exports = mongoose.model("todo", todo_schema)