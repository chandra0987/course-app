const Instructor = require('../models/instructor-model');
const instructorCltr = {};

//list
instructorCltr.list = async (req,res) => {
    try{
        const instructor = await Instructor.find();
        res.json(instructor);
    }catch(err){
        console.log(err);
        res.status(500).json({ error: 'something went wrong!!'})
    }

}
//create
instructorCltr.create= async (req,res) => {
    try{
        const body = req.body;
        const instructor = await Instructor.create(body);
        res.json(instructor);
    }catch(err){
        console.log(err);
        res.status(500).json({ error:'something went wrong!!'})
    }
}

//show
instructorCltr.show = async (req,res) => {
    const id = req.params.id;
    try{
        const instructor = await Instructor.findById(id);
        res.json(instructor);
    }catch(err){
        console.log(err);
        res.status(500).json({ error: 'something went wrong!!'})
    }
}

//update
instructorCltr.update = async(req,res) => {
    const id = req.params.id;
    const body = req.body;
    try{
        const instructor = await Instructor.findByIdAndUpdate(id,body,{new: true, runValidators: true});
        res.json(instructor);
    }catch(err){
        console.log(err);
        res.status(500).json({ error: 'something went wrong!!'})
    }
}

//remove
instructorCltr.remove = async(req,res) => {
    const id = req.params.id;
    try{
        const instructor = await Instructor.findByIdAndDelete(id);
        res.json(instructor);
    }catch(err){
        console.log(err);
        res.status(500).json({ error: 'something went wrong!!'})
    }
}


module.exports = instructorCltr;
