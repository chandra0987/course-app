const Course = require('../models/course-model');
const CourseCltr = {};

//list
CourseCltr.list = async (req,res) => {
    try{
        const course = await Course.find();
        res.json(course);
    }catch(err){
        console.log(err);
        res.status(500).json({ error: 'something went wrong!!'})
    }

}
//create
CourseCltr.create = async (req,res) => {
    try{
        const body = req.body;
        const course = await Course.create(body);
        res.json(course);
    }catch(err){
        console.log(err);
        res.status(500).json({ error:'something went wrong!!'})
    }
}

//show
CourseCltr.show = async (req,res) => {
    const id = req.params.id;
    try{
        const course = await Course.findById(id);
        res.json(course);
    }catch(err){
        console.log(err);
        res.status(500).json({ error: 'something went wrong!!'})
    }
}

//update
CourseCltr.update = async(req,res) => {
    const id = req.params.id;
    const body = req.body;
    try{
        const course = await Course.findByIdAndUpdate(id,body,{new: true, runValidators: true});
        res.json(course);
    }catch(err){
        console.log(err);
        res.status(500).json({ error: 'something went wrong!!'})
    }
}

//remove
CourseCltr.remove = async(req,res) => {
    const id = req.params.id;
    try{
        const course = await Course.findByIdAndDelete(id);
        res.json(course);
    }catch(err){
        console.log(err);
        res.status(500).json({ error: 'something went wrong!!'})
    }
}


module.exports = CourseCltr;
