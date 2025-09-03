const Todo = require("../models/todo");
const User = require("../models/user");

exports.addTodo = async (req, res) => {
  try {
    const { content, userId } = req.body;

    if (!content || !userId) {
      return res.status(400).json({ error: "Content and userId are required" });
    }

    // check if user exists
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    // create todo linked to user
    const newTodo = new Todo({ content, user: user._id });
    const todo = await newTodo.save();

    // also push todo into user's todos array
    user.todos.push(todo._id);
    await user.save();

    res.status(201).json({ message: "Todo created successfully", todo });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

