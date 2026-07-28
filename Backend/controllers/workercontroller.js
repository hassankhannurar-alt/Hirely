import Worker from "../models/worker.js";

export const createWorkerProfile = async (req, res) => {
  try {
    const { userId, category, location, pricing, skills } = req.body;
    const workers = await Worker.create({
      userId,
      category,
      location,
      pricing,
      skills,
    });
    return res
      .status(201)
      .json({ message: "Worker profile created !", workers });
  } catch (error) {
    return res
      .status(500)
      .json({ message: " error in worker profile  !", error: error.message });
  }
};

export const searchWorkers = async (req, res) => {
  try {
    const { skills, location } = req.query;

    const workers = await Worker.find({
      skills: { $regex: skills, $options: "i" },
      location: { $regex: location, $options: "i" },
    });
    return res.status(200).json({
      workers,
    });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};
