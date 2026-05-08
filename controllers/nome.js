const Nomes = require('../models/nomes');



const Getnomes = async(req, res) =>{
    try{
        const nomes = await Nomes.find();
        res.json(nomes);

    }
    catch(error){
        res.status(500).json({message:error.message});
    }
}

const creatnomes = async(req, res) =>{
    

    try{
        const nomes = new Nomes({
            nomes: req.body.nomes
        });
        await nomes.save();
        res.status(201).json(nomes);
    }
    catch(error){
        res.status(400).json({message:error.message});
    }
}


//// read//////


const readnomes = async(req, res) =>{
    try{
        const nomes = await Nomes.find();
        res.json(nomes);
    }
    catch(error){
        res.status(500).json({message:error.message});
    }
}
//////update//////


const updatenomes = async(req, res) => {
         
    try{
        const nomes = await Nomes.findByIdAndUpdate(req.params.id, req.body, {new:true});
        if(!nomes){
            return res.status(404).json({message:'nome não encontrado'});
        }
        res.json(nomes);
    }
    catch(error){
        res.status(400).json({message:error.message});
    }
}


///// delete//////

const deletenomes = async (req, res) => {
    try{
        const nomes = await Nomes.findByIdAndDelete(req.params.id);
        if(!nomes){
            return res.status(404).json({message:'nome não encontrado'});
        }
        res.json({message: 'nome deletado com sucesso'});
    }
    catch(error){
        res.status(400).json({message:error.message});
    }
}

module.exports ={ 
    Getnomes,
    creatnomes,
    readnomes,
    updatenomes,
    deletenomes
}