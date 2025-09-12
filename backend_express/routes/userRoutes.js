const express = require('express');
 const router = express.Router(); const 
 { getAllUsers, getUser, updateUser, signup ,login,
    deleteUser
  } = require('../control/userController'); 
  const auth = require("../middleware/auth")
  
  // GET /api/users - Get all users 
  router.get('/', getAllUsers);

   // GET /api/users/:id - Get single user 
   router.get('/userpart/:id', getUser ); 

   // PUT /api/users/:id - Update user r
   router.put('/edit/:id', updateUser);

    // DELETE /api/users/:id - Delete user r
    router.delete('/delete/:id', deleteUser); 

    //loging user 
    router.post("/login",login);

    //create users 
    router.post("/signup", signup)

    module.exports = router;
