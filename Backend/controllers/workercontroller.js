import Worker from "../models/worker.js";

export const createWorkerProfile = async (req, res) => {
  try {
    const {
      userId,
      category,
      location,
      pricing,
      skills,
      profession,
      experience,
      description,
      profileImage,
      serviceCharges,
      availability,
      city,
    } = req.body;

    const worker = await Worker.create({
      userId,
      category,
      location,
      pricing,
      skills,
      profession,
      experience,
      description,
      profileImage,
      serviceCharges,
      availability,
      city,

      // Automatic defaults
      rating: 0,
      numReviews: 0,
      featured: false,
    });

    return res.status(201).json({
      message: "Worker profile created successfully!",
      worker,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error creating worker profile!",
      error: error.message,
    });
  }
};

export const searchWorkers = async (req, res) => {
  try {
    const { skills, location } = req.query;

    const workers = await Worker.find({
      skills: { $regex: skills || "", $options: "i" },
      location: { $regex: location || "", $options: "i" },
    });

    return res.status(200).json({ workers });
  } catch (error) {
    return res.status(500).json({
      error: error.message,
    });
  }
};

export const getAllWorkers = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const workers = await Worker.find()
      .select(
        "userId profession skills location city rating numReviews profileImage serviceCharges availability featured",
      )
      .skip(skip)
      .limit(limit);

    const total = await Worker.countDocuments();

    return res.status(200).json({
      workers,
      total,
      page,
      totalPages: Math.ceil(total / limit),
    });
  } catch (error) {
    return res.status(500).json({
      error: error.message,
    });
  }
};

export const getFeaturedWorkers = async (req, res) => {
  try {
    const workers = await Worker.find({
      featured: true,
    })
      .sort({ rating: -1, numReviews: -1 })
      .limit(8);

    return res.status(200).json({ workers });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

export const getWorkerById = async (req, res) => {
  try {
    const worker = await Worker.findById(req.params.id).populate(
      "userId",
      "name email",
    );

    if (!worker) {
      return res.status(404).json({
        message: "Worker not found!",
      });
    }

    return res.status(200).json({
      worker,
    });
  } catch (error) {
    return res.status(500).json({
      error: error.message,
    });
  }
};

export const getWorkerRating = async (req, res) => {
  try {
    const worker = await Worker.findById(req.params.id).select(
      "rating numReviews",
    );

    if (!worker) {
      return res.status(404).json({
        message: "Worker not found!",
      });
    }

    return res.status(200).json({
      averageRating: worker.rating,
      totalReviews: worker.numReviews,
    });
  } catch (error) {
    return res.status(500).json({
      error: error.message,
    });
  }
};

//if (worker.rating >= 4.8 && worker.numReviews >= 5 && worker.availability) {
// worker.featured = true;
//} else {
//worker.featured = false;
//}
