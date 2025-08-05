const express = require('express')
const mongoose = require('mongoose')
const courseSchema = new mongoose.Schema({
    title : {
        type: String,
        required: true,
        unique: true

    },
    description: {
        type: String
    },
    instructor:{
      type: mongoose.Schema.Types.ObjectId,
      required:true,
        ref:'instructor'
    }

}, {timestamps:true});
const Course = mongoose.model('course',courseSchema)

module.exports= Course;
