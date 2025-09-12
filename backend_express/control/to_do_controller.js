const todoSchema = require("../models/todo_schema")



exports.addTodo = async (req, res) => {

    try {
        const userId = req.user
        const { content } = req.body;
        const newTodo = new todoSchema({
            content
        })
        const todo = await newTodo.save();
        res.status(201).json({
            message: "todo created successfully",
            todo
        })


    } catch (error) {
        res.status(500).json({ error: error.message })

    }


}

exports.GetTodo = async (req, res) => {
    try {
        const todos = await todoSchema.find();
        res.json(todos);
        res.status(200).json({ message: "succ gotten data " })
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};



exports.deleteTodo = async (req, res) => {
    try {
        const { id } = req.params;

        const { task } = await todoSchema.findByIdAndDelete(id);

        if (!task) {
            return res.status(404).json({ message: "user not found" });
        }
        res.json({ message: "User deleted succ" })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}



// module.exports = { add_todo }