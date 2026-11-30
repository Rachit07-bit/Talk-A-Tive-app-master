type: "module"=> we can write import /export syntax , by default it is common js(require syntax)
express provides different features that help us to build api pretty simply(routes, middlewares, etc)

mongoose helps in connecting with db and creating models
next, we first make the auth routes usign the express router
whenever someone hits the endpoints like signup, login etc we have build fn which runs using http requests like post, get etc
we write the fn in auth controller 
for signup=> read the req body (use express.json() to extract json data from req body), check the requirements and if correct then hash the password, 
create a new user model with hashed pass and push into db, also generate json web token using a fn written in utils , and send that token into cookies to frontend that will be further used to authenticate the user 

//generate token=> uses jwt.sign method which uses payload to differentiate the user 
httpOnly: true,
        // 1. 🔐 Protection from XSS (Cross-Site Scripting)
        // HTTP-only cookies cannot be accessed via JavaScript (document.cookie)
        
        // Even if an attacker injects malicious JS (via XSS), they cannot steal the JWT
        
        // If you store the JWT in localStorage or sessionStorage, it's easily accessible by JS, and hence more vulnerable
samesite: "strict"
        // CSRF (Cross-Site Request Forgery) is a type of attack where a malicious website tricks your browser into making unwanted requests to a legitimate site where you're already authenticated — without your knowledge.
similarly we created login and logout endpoints
also created update-profile endpoint which will be protected route and we will write a middleware for it 
for creating the protected route middleware we have to validate the token 
//first we use the req.cookies.xjwt(name that we write in cookie) also use cookieparser so that it can read the token now we chck for the userid(payload) and try to compare it,
The jwt secret is always used in creating and validating the token to decode it
so decoded contains the payload which is in our case userId, exp time , timestamp
//now we search the user in our db using the findbyid method on user model but 
**we dont want password so we use select and -password 
//after the validation 
When you successfully validate a JWT (via jwt.verify()), you usually fetch the user from the database. Then, you attach that user to the request object (req) so that:

Later middleware or routes can access it

You don’t have to fetch the user again

You know who the currently logged-in user is
router.get("/me", protect, (req, res) => {
  res.json(req.user); // 🎯 Already fetched, no need to re-verify or query DB again
});

also we used a function to update the profile using cloudinary (import)
setup the key, secret, name of cloudinary and then set up 

we write a fn for updating the profile pic afetr middleware which has req.user which is used in the function to dget user id , after that we update using findidandupdate the user 

also write a function to check to get the user details whenever needed in the logged in session for validation 

//message  routes and model


