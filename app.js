const fs = require("fs").promises;
const path = require("path");
const readLine = require("readline/promises");

const rl = readLine.createInterface({
    input: process.stdin,
    output: process.stdout
});

const filePath = path.join(__dirname, "users.json");

async function loadUsers() {
    try {
        const data = await fs.readFile(filePath, "utf8");
        return JSON.parse(data);
    }
    catch (error) {

        if (error.code === "ENOENT") {
            console.log("Users file not found. Starting with an empty list.");
            return [];
        }

        throw error;
    }
}
function validateName(name) {
    return typeof name === "string" && name.trim().length > 0;
}

function validateAge(age) {
    const userAge = Number(age);
    return Number.isInteger(userAge) && userAge > 0;
}

function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validateUser(name, age, email) {
    const errors = [];

    if (!validateName(name)) {
        errors.push("Invalid name");
    }

    if (!validateAge(age)) {
        errors.push("Invalid age");
    }

    if (!validateEmail(email)) {
        errors.push("Invalid email");
    }

    return errors;
}


async function addUser(name, age, email){

    try{
        const users = await loadUsers();
        const errors = validateUser(name, age, email);

        if(errors.length>0){
            errors.forEach(error=>console.log(error));
            return;
        }
    
 

    const newUser = {
        id: Date.now(),
        name: name,
        age: Number(age),
        email: email
    };
    users.push(newUser);

    const updatedData = JSON.stringify(users, null, 2);
    await fs.writeFile(filePath, updatedData);

    console.log("user added succesfully");
}catch(error){
    console.log("something went wrong: ", error.message);
   
}}

async function getAllUsers(){
     const users = await loadUsers();
     
    console.log(users);
}

async function idUser(id){
    const users = await loadUsers();

    const user = users.find(user=> user.id === Number(id));

    if(!user){
        console.log("user not found");
        return;
    }
    console.log(user);
}

async function updateUser(id, email){

    const users = await loadUsers();

    const user = users.find(user=> user.id=== Number(id));

    if(!user){
        console.log("user not found");
        return;

    }
    user.email = email;

    const updatedData = JSON.stringify(users, null, 2);
    await fs.writeFile(filePath, updatedData);
    console.log("user updated succesfully");



}
async function deleteUser(name){

    const users = await loadUsers();

    const user = users.find(user=> user.name ===name);

    if(!user){
        console.log("user not found");
        return;
    }

    const updatedUsers = users.filter(user=> user.name !=name);

    const updatedData = JSON.stringify(updatedUsers, null, 2);
    
    await fs.writeFile(filePath, updatedData);

    console.log("user deleted succesfully");

 

}
async function startApp(){

    while(true){

    console.log("\n===== USER DATA MANAGER =====");
    console.log("1. Add a new user");
    console.log("2. View all users");
    console.log("3. Find a user by ID");
    console.log("4. Update a user's email");
    console.log("5. Delete a user");
    console.log("6. Exit");
    
    const choice = await rl.question("choose an option between 1-6:");

    switch(choice){
        case "1":{
            const name = await rl.question("Enter your name: ");
            const age = await rl.question("Enter your age: ");
            const email = await rl.question("Enter your email: ");

            await addUser(name, age, email);
            break;
    }

        case "2": {
        await getAllUsers();
        break;
    }

       case "3":{
        const id = await rl.question("Enter user ID: ");
        await idUser(id);
        break;}

       case "4":{

       const id = await rl.question("Enter user ID: ");
       const email =  await rl.question("Enter your email: "); 
       await updateUser(id, email);
       break;}

       case "5":{
        const name = await rl.question("Enter your name: ");
        await deleteUser(name);
        break;
       }

       case "6":
        console.log("Thank you for using Data Manager!");
        rl.close();
        return;


        
       
    }}}

    
  



startApp();