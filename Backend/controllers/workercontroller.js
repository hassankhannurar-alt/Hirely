import Worker from "../models/worker.js";
import cloudinary from "../config/cloudinary.js";

const editableFields = [
  "category", "location", "pricing", "skills", "city", "profession",
  "experience", "description", "profileImage", "serviceCharges", "availability",
];

const hasInvalidPricing = ({ pricing, serviceCharges }) => (
  (pricing !== undefined && (!Array.isArray(pricing) || pricing.some((value) => !Number.isFinite(Number(value)) || Number(value) < 0)))
  || (serviceCharges !== undefined && (!Number.isFinite(Number(serviceCharges)) || Number(serviceCharges) < 0))
);

export const createWorkerProfile = async (req, res) => {
  try {
    const {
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
    const userId = req.user.id;

    if (hasInvalidPricing({ pricing, serviceCharges })) {
      return res.status(400).json({ message: "Pricing and service charges must be valid positive numbers." });
    }

    const existingWorker = await Worker.findOne({ userId });
    if (existingWorker) {
      return res.status(409).json({
        message: "A worker profile already exists for this account.",
        worker: existingWorker,
      });
    }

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
    if (error.code === 11000) {
      return res.status(409).json({ message: "A worker profile already exists for this account." });
    }
    if (error.name === "ValidationError") {
      return res.status(400).json({ message: error.message });
    }
    return res.status(500).json({
      message: "Error creating worker profile!",
    });
  }
};

export const getMyWorkerProfile = async (req, res) => {
  try {
    const worker = await Worker.findOne({ userId: req.user.id }).populate(
      "userId",
      "name email phone city bio image",
    );
    if (!worker) {
      return res.status(404).json({ success: false, message: "Worker profile not created yet" });
    }
    return res.status(200).json({ success: true, worker });
  } catch {
    return res.status(500).json({ message: "Could not load worker profile." });
  }
};

export const updateMyWorkerProfile = async (req, res) => {
  try {
    const updates = Object.fromEntries(
      editableFields
        .filter((field) => Object.hasOwn(req.body, field))
        .map((field) => [field, req.body[field]]),
    );
    if (hasInvalidPricing(updates)) {
      return res.status(400).json({ message: "Pricing and service charges must be valid positive numbers." });
    }
    const worker = await Worker.findOneAndUpdate(
      { userId: req.user.id },
      updates,
      { new: true, runValidators: true },
    ).populate("userId", "name email phone city bio image");
    if (!worker) {
      return res.status(404).json({ success: false, message: "Worker profile not created yet" });
    }
    return res.status(200).json({
      success: true,
      message: "Worker profile updated successfully.",
      worker,
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({ message: error.message });
    }
    return res.status(500).json({ message: "Could not update worker profile." });
  }
};

export const uploadMyWorkerProfileImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "Please select an image to upload." });
    }
    const worker = await Worker.findOne({ userId: req.user.id });
    if (!worker) {
      return res.status(404).json({ message: "Worker profile not created yet" });
    }
    const result = await cloudinary.uploader.upload(req.file.path);
    worker.profileImage = result.secure_url;
    await worker.save();
    return res.status(200).json({
      message: "Worker profile image uploaded successfully.",
      imageUrl: result.secure_url,
    });
  } catch {
    return res.status(500).json({ message: "Could not upload worker profile image." });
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
