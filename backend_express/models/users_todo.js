const mongoose = require("mongoose")

const todo_schema = new mongoose.Schema({
    content: {
        type: String,
        required: true
    }
}

)

module.exports = mongoose.model("todo", todo_schema)