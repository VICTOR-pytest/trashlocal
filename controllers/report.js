const Report = require('../models/report');
const mongoose = require('mongoose');




const getreport = async (req, res) => {

    try {

        const reports = await Report.find();

        res.json(reports);

    } catch(error) {

        res.status(500).json({
            message: error.message
        });
    }
};




const createreport = async (req, res) => {

    try {

        const report = new Report({
            report: req.body.report
        });

        await report.save();

        res.status(201).json(report);

    } catch(error) {

        res.status(400).json({
            message: error.message
        });
    }
};




const readreport = async (req, res) => {

    try {

        const reports = await Report.find();

        res.json(reports);

    } catch(error) {

        res.status(500).json({
            message: error.message
        });
    }
};




const updatereport = async (req, res) => {

    try {

        const report = await Report.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        if(!report) {

            return res.status(404).json({
                message: 'Report não encontrado'
            });
        }

        res.json(report);

    } catch(error) {

        res.status(400).json({
            message: error.message
        });
    }
};




const deletereport = async (req, res) => {

    try {

        const report = await Report.findByIdAndDelete(req.params.id);

        if(!report) {

            return res.status(404).json({
                message: 'Report não encontrado'
            });
        }

        res.json({
            message: 'Report deletado com sucesso'
        });

    } catch(error) {

        res.status(400).json({
            message: error.message
        });
    }
};




module.exports = {getreport, createreport, readreport, updatereport, deletereport};