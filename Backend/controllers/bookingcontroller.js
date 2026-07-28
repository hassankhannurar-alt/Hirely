import Booking from "../models/booking.js";

export const createBooking = async (req, res) => {
  try {
    const { clientId, workerId, service, date, price } = req.body;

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

    const bookings = await Booking.find({ workerId: id }).populate(
      "clientId",
      "name email",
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
    booking.status = "completed";
    await booking.save();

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

    const bookings = await Booking.find({
      workerId: id,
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
