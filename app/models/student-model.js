const express = require('express')
const mongoose = require('mongoose')
const StudentSchema = new mongoose.Schema({
    name:{
       type:String,
        required:true,
    },
   email:{
        type:String,
       required:true,
       unique:true
   },
    enrolledcourses:{
       type:[mongoose.Schema.Types.ObjectId],
      res:'course'
   }
});
 const Student = mongoose.model('student',StudentSchema);

 module.exports = Student;