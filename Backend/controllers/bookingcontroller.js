import Booking from "../models/booking.js";
import Worker from "../models/worker.js";
import Notification from "../models/notification.js";
import mongoose from "mongoose";

export const createBooking = async (req, res) => {
  try {
    const { workerId, service, date, price } = req.body;
    const clientId = req.user.id;

    if (!workerId || !service || !date || price === undefined) {
      return res.status(400).json({
        message: "Worker, service, date and price are required.",
      });
    }

    if (!mongoose.isValidObjectId(workerId)) {
      return res.status(404).json({ message: "Client or worker not found." });
    }

    const worker = await Worker.findById(workerId);
    if (!worker) {
      return res.status(404).json({ message: "Client or worker not found." });
    }

    const booking = await Booking.create({
      clientId,
      workerId,
      service,
      date,
      price,
    });

    return res
      .status(201)
      .json({ message: " Booking Created successfully !", booking });
  } catch (error) {
    return res
      .status(500)
      .json({ message: " error in Booking ", error: error.message });
  }
};

export const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate("clientId", "name email")
      .populate("workerId");

    res.status(200).json({ message: "All Bookings", bookings });
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
};

export const getClientBookings = async (req, res) => {
  try {
    const { id } = req.params;
    if (req.user.id !== id) {
      return res.status(403).json({ message: "Access denied!" });
    }

    const bookings = await Booking.find({ clientId: id }).populate("workerId");
    //is main tu worker id muajod hain is se ham populate k zarye worker ki full detail lety hain
    return res.status(200).json({ message: "client Bookings", bookings });
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
};

export const getWorkerBooking = async (req, res) => {
  try {
    const { id } = req.params;
    if (req.user.id !== id) {
      return res.status(403).json({ message: "Access denied!" });
    }

    const worker = await Worker.findOne({ userId: id });
    if (!worker) {
      return res.status(404).json({ message: "Worker not found!" });
    }

    const bookings = await Booking.find({ workerId: worker._id }).populate(
      "clientId",
      "name email phone city bio image",
    );
    return res.status(200).json({ message: "worker  Bookings", bookings });
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
};
// booking accept
export const acceptBooking = async (req, res) => {
  try {
    const { id } = req.params;

    const booking = await Booking.findById(id);

    if (!booking) {
      return res.status(404).json({
        message: " Booking is not found !",
      });
    }
    booking.status = "accepted";
    await booking.save();

    return res.status(200).json({
      message: " Booking Accepted !",
    });
  } catch (error) {
    return res.status(500).json({
      error: error.message,
    });
  }
};

// complete booking

export const completeBooking = async (req, res) => {
  try {
    const { id } = req.params;

    const booking = await Booking.findById(id);

    if (!booking) {
      return res.status(404).json({
        message: " Booking is not found !",
      });
    }

    if (booking.status === "completed") {
      return res.status(200).json({
        message: " Booking already completed !",
      });
    }

    booking.status = "completed";
    await booking.save();

    const existingNotification = await Notification.findOne({
      recipientId: booking.clientId,
      bookingId: booking._id,
      type: "REVIEW_REQUEST",
    });

    if (!existingNotification) {
      await Notification.create({
        recipientId: booking.clientId,
        senderId: null,
        type: "REVIEW_REQUEST",
        title: "Rate Your Professional ⭐",
        message:
          "Your service has been completed. Please take a moment to rate your professional.",
        bookingId: booking._id,
        workerId: booking.workerId,
        isRead: false,
      });
    }

    const worker = await Worker.findById(booking.workerId);
    if (worker) {
      const workerNotificationAlreadyExists = await Notification.findOne({
        recipientId: worker.userId,
        bookingId: booking._id,
        type: "JOB_COMPLETED",
      });

      if (!workerNotificationAlreadyExists) {
        await Notification.create({
          recipientId: worker.userId,
          senderId: booking.clientId,
          type: "JOB_COMPLETED",
          title: "Job Completed Successfully ✓",
          message:
            "This booking has been marked as completed. Your client has been invited to rate your service.",
          bookingId: booking._id,
          workerId: booking.workerId,
          isRead: false,
        });
      }
    }

    return res.status(200).json({
      message: " Booking completed !",
    });
  } catch (error) {
    return res.status(500).json({
      error: error.message,
    });
  }
};
// worker earnings

export const workerEarnings = async (req, res) => {
  try {
    const { id } = req.params;
    if (req.user.id !== id) {
      return res.status(403).json({ message: "Access denied!" });
    }

    const worker = await Worker.findOne({ userId: id });
    if (!worker) {
      return res.status(404).json({ message: "Worker not found!" });
    }

    const bookings = await Booking.find({
      workerId: worker._id,
      status: "completed", // matlab completed job only
    });
    const total = bookings.reduce((acc, item) => {
      return acc + item.price;
    }, 0);
    return res.status(200).json({
      totalEarning: total,
      completedjobs: bookings.length,
    });
  } catch (error) {
    return res.status(500).json({
      error: error.message,
    });
  }
};
// cancell booking
export const cancelBooking = async (req, res) => {
  try {
    const { id } = req.params;

    const booking = await Booking.findById(id);

    if (!booking) {
      return res.status(404).json({
        message: " Booking not found !",
      });
    }
    booking.status = "cancelled";
    await booking.save();

    return res.status(200).json({
      message: " Booking cancelled !",
    });
  } catch (error) {
    return res.status(500).json({
      error: error.message,
    });
  }
};
