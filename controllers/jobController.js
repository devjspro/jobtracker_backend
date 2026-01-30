import Job from "../models/Job.js";
// CREATE JOB
export const createJob = async (req, res) => {
    try {
        const job = await Job.create(req.body)
        res.json(job)
    } catch (error) {
        res.status(400).json({err:error.message})
    }
};
// GET JOBS
export const getJobs = async (req, res) => {
    const {status} = req.query
    const filter = status ? {status} : {}
    const jobs = await Job.find(filter).sort({createdAt:-1})
    res.json(jobs)
};
// UPDATE JOB
export const updateJob = async (req, res) => {
    const job = await Job.findByIdAndUpdate(req.params.id,req.body,{new:true})
    res.json(job)
};
// DELETE JOB
export const deleteJob = async (req, res) => {
    await Job.findByIdAndDelete(req.params.id)
    res.json({message:"Job deleted successfully"})
};