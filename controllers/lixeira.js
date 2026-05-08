const Lixeira = require('../models/lixeira');



const getlixeira = async(req, res) =>{
    try{
        const lixeira = await Lixeira.find();
        res.json(lixeira);

    }
    catch(error){
        res.status(500).json({message:error.message});
    }
}

const creatlixeira = async(req, res) =>{
    

    try{
        const lixeira = new Lixeira({
            lixeira: req.body.lixeira
        });
        await lixeira.save();
        res.status(201).json(lixeira);
    }
    catch(error){
        res.status(400).json({message:error.message});
    }
}


//// read//////


const readlixeira = async(req, res) =>{
    try{
        const lixeira = await Lixeira.find();
        res.json(lixeira);
    }
    catch(error){
        res.status(500).json({message:error.message});
    }
}
//////update//////


const updatelixeira = async(req, res) => {
    try{
        const lixeira = await Lixeira.findByIdAndUpdate(req.params.id, req.body, {new:true});
        if(!lixeira){
            return res.status(404).json({message:'lixeira não encontrada'});
        }
        res.json(lixeira);
    }
    catch(error){
        res.status(400).json({message:error.message});
    }
}


///// delete//////

const deletelixeira = async (req, res) => {
    try{
        const lixeira = await Lixeira.findByIdAndDelete(req.params.id);
        if(!lixeira){
            return res.status(404).json({message:'lixeira não encontrada'});
        }
        res.json({message: 'lixeira deletada com sucesso'});
    }
    catch(error){
        res.status(400).json({message:error.message});
    }
}

module.exports ={ 
    getlixeira,
    creatlixeira,
    readlixeira,
    updatelixeira,
    deletelixeira
}