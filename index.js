const express = require('express')
const cors = require('cors')
const app = express()
const mongoose = require('mongoose')
const port = 3333;
app.use(cors());
app.use(express.json());
const instructorCltr = require('./app/controllers/intructors-controller');
const courseCltr = require('./app/controllers/course-controller'); 
const studentCltr = require('./app/controllers/student-controller');


const configureDB = require('./config/db');



const Instructor = require('./app/models/instructor-model.js');
// Instructor();
const Student = require('./app/models/student-model.js');
// Student();
const Course = require('./app/models/course-model.js');
//course();
//  async function configureDB() {
//     try {
//         await mongoose.connect('mongodb://127.0.0.1:27017/course-april25');
//         console.log('connected to db');
//    } catch (err) {
//        console.log('error connecting db', err.message)
//    }
// }
//  configureDB();

// // create schema blueprint
//  const instructor = require("./app/models/instructor-model.js");
// const instructorSchema = new mongoose.Schema({
//     name: {
//         type: String,
//         required: true
//     },
//     email: {
//          type: String,
//         required: true,
//         unique: true
//     },
//     expertise: {
//         type: String
//      }
//  }, { timestamps: true });
//  const Instructor = mongoose.model('Instructor', instructorSchema);
//  const courseSchema = new mongoose.Schema({
//     title : {
//         type: String,
//         required: true,
//         unique: true

//     },
//     description: {
//         type: String
//     },
//     instructor:{
//       type: mongoose.Schema.Types.ObjectId,
//       required:true,
//         ref:'instructor'
//     }

// }, {timestamps:true});
// const Course = mongoose.model('course',courseSchema)
//  const StudentSchema = new mongoose.Schema({
//     name:{
//        type:String,
//         required:true,
//     },
//    email:{
//         type:String,
//        required:true,
//        unique:true
//    },
//     enrolledcourses:{
//        type:[mongoose.Schema.Types.ObjectId],
//       res:'course'
//    }
// });
//  const student = mongoose.model('student',StudentSchema);

//set up api
// app.get('/api/instructor', async (req, res) => {
//     try {
//         const instructor = await Instructor.find();
//         res.json(instructor);
//     } catch (err) {
//         console.log(err);
//         res.status(500).json({ errors: 'oops!! something went wrong!!!' });
//     }
// });
// app.get('/api/course', async(req,res) => {
//     try{
//         const course = await Course.find();
//         res.json(course);
//     }catch(err){
//         console.log(err);
//         res.status(500).json({ errors: 'opps!! something went wrong!!'});
//     }
// })
// app.get('/api/student', async(req,res) => {
//     try{
//         const Student = await student.find();
//         res.json(Student);
//     }catch(err){
//         console.log(err);
//         res.status(500).json({errors: 'opps!! something went wrong!!'});
//     }
// })
app.get('/api/instructors',instructorCltr.list);
app.post('/api/instructors', instructorCltr.create);
app.get('/api/instructors/:id',instructorCltr.show);
app.put('/api/instructors/:id', instructorCltr.update);
app.delete('/api/instructors/:id', instructorCltr.remove);

app.get('/api/course', courseCltr.list);
app.post('/api/course', courseCltr.create);
app.get('/api/course/:id',courseCltr.show);
app.put('/api/course/:id', courseCltr.update);
app.delete('/api/course/:id', courseCltr.remove);

app.get('/api/student', studentCltr.list);
app.post('/api/student', studentCltr.create);
app.get('/api/student/:id', studentCltr.show);
app.put('/api/student/:id', studentCltr.update);
app.delete('/api/student/:id', studentCltr.remove);
// app.post('/api/instructor', async (req, res) => {
//     const body = req.body;
//     try{
//         const instructor = await Instructor.create(body);
//         res.json(instructor)

//     } catch (err) {
//         console.log(err);
//         res.status(500).json({ error: 'something went wrong!!!' });
//     }

// });
// const instructorCltr = require('./controllers/instructor');


// app.post('/api/course', async (req,res) => {
//     const body = req.body;
//     try{
//         const course = await Course.create(body);
//         res.json(course)
//     }catch(err){
//         console.log(err);
//         res.status(500).json({ error: 'something went wrong!!'})
//     }
// })
// app.post('/api/student', async (req,res) => {
//     const body = req.body;
//     try{
//         const Student = await student.create(body);
//         res.json(Student)
//     }catch(err){
//         console.log(err);
//         res.status(500).json({ error: 'something went wrong!!'})
//     }
// })
// app.get('/api/instructor/:id', async (req, res) => {
//     const id = req.params.id;
//     try {
//         const instructor = await Instructor.findById(id);
//         res.json(instructor);
//     } catch (err) {
//         console.log(err);
//         res.status(500).json({ error: 'something went wrong!!!' });
//     }
// });
// app.get('/api/course/:id', async (req,res) => {
//     const id = req.params.id;
//     try{
//         const course = await Course.findById(id);
//         res.json(course);
//     }catch(err){
//         console.log(err);
//         res.status(500).json({ error: 'something went wrong!!'});
//     }
// })
// app.get('/api/student/:id', async(req,res) => {
//     const id = req.params.id;
//     try{
//         const Student = await student.findById(id);
//         res.json(Student);
//     }catch(err){
//         console.log(err);
//         res.status(500).json({ error: 'something went wrong!!'});
//     }
// })
// app.put('/api/instructor/:id', async (req, res) => {
//     const id = req.params.id;
//     const body = req.body;
//     try {
//         const instructor = await Instructor.findByIdAndUpdate(id, body, { new: true, runValidators: true });
//         res.json(instructor)
//     } catch (err) {
//         console.log(err);
//         res.status(500).json({ json: 'something went wrong!!!' })

//     }
// });
// app.put('/api/course/:id', async(req,res) => {
//     const id = req.params.id;
//     const body = req.body;
//     try{
//         const course = await Course.findByIdAndUpdate(id,body,{ new: true, runValidators: true});
//         res.json(course)
//     }catch (err){
//         console.log(err);
//         res.status(500).json({ json: 'something went wrong!!'})
//     }
// });
// app.put('/api/student/:id', async(req,res) => {
//     const id = req.params.id;
//     const body = req.body;
//     try{
//         const Student = await student.findByIdAndUpdate(id,body,{new: true, runValidators: true});
//         res.json(Student)
//     }catch(err){
//         console.log(err);
//         res.status(500).json({ json: 'something went wrong!!'})
//     }
// })
// app.delete('/api/instructor/:id', async(req,res) => {
//     const id = req.params.id;
//     try{
//         const instructor = await Instructor.findByIdAndDelete(id);
//         if(!instructor){
//             return res.status(404).json({});
//         }
//         res.json(instructor);
//     }catch(err){
//         console.log(err);
//         res.status(500).json({error: 'something went wrong!!!'})
//     }
// });
// app.delete('/api/course/:id', async(req,res) => {
//     const id = req.params.id;
//     try{
//         const course = await Course.findByIdAndDelete(id);
//         if(!course){
//         return res.status(404).json({});
//         }
//         res.json(course);
//     }catch(err){
//         console.log(err);
//         res.status(500).json({ error: 'something went wrong!!!'})
//     }
// })
// app.delete('/api/student/:id', async(req,res) => {
//   const id = req.params.id;
//   try{
//     const Student = await student.findByIdAndDelete(id);
//     if(!Student){
//       return res.status(404).json({});
//     }
//     res.json(Student);
//   }catch(err){
//     console.log(err);
//     res.status(500).json({ error: 'something went wrong!!'})
//   }
// })

app.listen(port, () => {
    console.log('server running port is', port)
})
