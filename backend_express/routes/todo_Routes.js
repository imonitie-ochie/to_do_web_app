const express = require("express");
const {addTodo,GetTodo, deleteTodo} = require("../control/to_do_controller");
const router = require("./userRoutes");


//Get /todo/to_do = get all todo 
router.get("/",GetTodo)

//post  /todo/add_todo/:id
router.post("/add_todo",addTodo)

//deleteTodo /todo/delete/id
router.delete("/delete/:id")
