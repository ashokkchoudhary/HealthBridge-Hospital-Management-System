const express=require("express");
const path=require("path");
const mongoose=require("mongoose");
const session=require("express-session");

const Patient=require("./models/patient");
const Doctor=require("./models/doctor");
const Appointment=require("./models/Appointment");

const app=express();

mongoose.connect("mongodb+srv://healthbridge_user:healthbridge0609@cluster0.tp00nn5.mongodb.net/healthbridge?retryWrites=true&w=majority")
.then(()=>{console.log("MongoDB Connected Successfully");})
.catch((err)=>{console.log("Connection Error:",err);});

app.use(express.urlencoded({extended:true}));
app.use(express.json());
app.use(express.static(path.join(__dirname,"public")));

app.use(session({
secret:"healthbridge_secret",
resave:false,
saveUninitialized:true
}));

function checkLogin(req,res,next){
if(!req.session.user){return res.redirect("/login");}
next();
}

app.get("/login",(req,res)=>{
if(req.session.user){return res.redirect("/");}
res.sendFile(path.join(__dirname,"views","login.html"));
});

app.post("/login",(req,res)=>{
const {email,password}=req.body;
if(email==="admin@healthbridge.com" && password==="admin123"){
req.session.user=email;
res.redirect("/");
}else{
res.send("Invalid Login");
}
});

app.get("/logout",(req,res)=>{
req.session.destroy(()=>{res.redirect("/login");});
});

app.get("/",checkLogin,(req,res)=>{
res.sendFile(path.join(__dirname,"views","index.html"));
});

app.get("/register",checkLogin,(req,res)=>{
res.sendFile(path.join(__dirname,"views","register.html"));
});

app.get("/doctor",checkLogin,(req,res)=>{
res.sendFile(path.join(__dirname,"views","doctor.html"));
});

app.get("/appointment",checkLogin,(req,res)=>{
res.sendFile(path.join(__dirname,"views","appointment.html"));
});

app.get("/appointments",checkLogin,(req,res)=>{
res.sendFile(path.join(__dirname,"views","appointments.html"));
});

app.get("/patients",async(req,res)=>{
try{
const allPatients=await Patient.find();
res.json(allPatients);
}catch(error){
res.status(500).send("Error fetching patients");
}
});

app.get("/doctors-data",async(req,res)=>{
try{
const doctors=await Doctor.find();
res.json(doctors);
}catch(error){
res.status(500).send("Error fetching doctors");
}
});

app.get("/appointments-data",async(req,res)=>{
try{
const appointments=await Appointment.find();
res.json(appointments);
}catch(error){
res.status(500).send("Error fetching appointments");
}
});

app.post("/register",async(req,res)=>{
try{
await Patient.create({
name:req.body.name,
email:req.body.email,
phone:req.body.phone
});
res.redirect("/register");
}catch(error){
console.log(error);
res.status(500).send("Error saving patient");
}
});

app.post("/book-appointment",async(req,res)=>{
try{
await Appointment.create({
patientName:req.body.patientName,
doctorName:req.body.doctorName,
date:req.body.date,
time:req.body.time
});
res.redirect("/appointments");
}catch(error){
console.log(error);
res.status(500).send("Error booking appointment");
}
});

app.delete("/delete-appointment/:id",async(req,res)=>{
try{
await Appointment.findByIdAndDelete(req.params.id);
res.json({message:"Appointment Deleted"});
}catch(error){
console.log(error);
res.status(500).send("Error deleting appointment");
}
});

app.put("/update-appointment/:id",async(req,res)=>{
try{
await Appointment.findByIdAndUpdate(req.params.id,{
patientName:req.body.patientName,
doctorName:req.body.doctorName,
date:req.body.date,
time:req.body.time
});
res.json({message:"Appointment Updated"});
}catch(error){
console.log(error);
res.status(500).send("Error updating appointment");
}
});

app.get("/add-doctors", async function(req,res){

await Doctor.insertMany([
{name:"Dr. Sharma", specialization:"Cardiologist", timing:"10 AM - 2 PM"},
{name:"Dr. Patel", specialization:"Dermatologist", timing:"11 AM - 4 PM"},
{name:"Dr. Singh", specialization:"Neurologist", timing:"9 AM - 1 PM"},
{name:"Dr. Mehta", specialization:"Pediatrician", timing:"10 AM - 3 PM"},
{name:"Dr. Gupta", specialization:"Dentist", timing:"12 PM - 5 PM"},
{name:"Dr. Verma", specialization:"General Physician", timing:"9 AM - 12 PM"}
]);

res.send("Doctors Added");

});

app.listen(3000,()=>{
console.log("Server running at http://localhost:3000");
});