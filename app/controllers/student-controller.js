const student = require('../models/student-model');
const Student = require('../models/student-model');
const studentCltr = {};

//list
studentCltr.list = async (req,res) => {
    try{
        const student = await Student.find();
        res.json(student);
    }catch(err){
        console.log(err);
        res.status(500).json({ error: 'something went wrong!!'})
    }

}
//create
studentCltr.create = async (req,res) => {
    try{
        const body = req.body;
        const student = await Student.create(body);
        res.json(student);
    }catch(err){
        console.log(err);
        res.status(500).json({ error:'something went wrong!!'})
    }
}

//show
studentCltr.show = async (req,res) => {
    const id = req.params.id;
    try{
        const student = await Student.findById(id);
        res.json(student);
    }catch(err){
        console.log(err);
        res.status(500).json({ error: 'something went wrong!!'})
    }
}

//update
studentCltr.update = async(req,res) => {
    const id = req.params.id;
    const body = req.body;
    try{
        const student = await Student.findByIdAndUpdate(id,body,{new: true, runValidators: true});
        res.json(student);
    }catch(err){
        console.log(err);
        res.status(500).json({ error: 'something went wrong!!'})
    }
}

//remove
studentCltr.remove = async(req,res) => {
    const id = req.params.id;
    try{
        const student = await Student.findByIdAndDelete(id);
        if(!student){
           return res.status(404).json({});
       }
        res.json(student);
    }catch(err){
        console.log(err);
        res.status(500).json({ error: 'something went wrong!!'})
    }
}


module.exports = studentCltr;
