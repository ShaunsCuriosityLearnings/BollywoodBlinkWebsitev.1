import User from "../models/user_models.js";
import { Webhook } from "svix";

export const clerkwebhook = async (req, res) => {
  const WEBHOOK_SECRET = 'whsec_r2lOB186A1abnUrItl+2d/+r9PQDxHWI';

  if (!WEBHOOK_SECRET) {
    return res.status(500).json({ message: "Webhook secret is missing" });
  }

  // req.body is a Buffer (because of bodyParser.raw in your route)
  const payload = req.body.toString("utf8");

  const wh = new Webhook(WEBHOOK_SECRET);
  let evt;
  try {
    evt = wh.verify(payload, {
      "svix-id": req.headers["svix-id"],
      "svix-timestamp": req.headers["svix-timestamp"],
      "svix-signature": req.headers["svix-signature"],
    });
  } catch (err) {
    return res.status(400).json({
      message: "Webhook verification failed",
      error: err.message,
    });
  }

  const { id, username, email_addresses, profile_image_url } = evt.data;

  if (evt.type === "user.created") {
    try {
      await User.findOneAndUpdate(
        { clerkUserId: id },
        {
          username: username || email_addresses[0].email_address,
          email: email_addresses[0].email_address,
          img: profile_image_url,
        },
        { upsert: true, new: true }
      );

      return res.status(201).json({ message: "User created/updated successfully" });
    } catch (err) {
      return res.status(500).json({ message: "Failed to save user", error: err.message });
    }
  }

  if (evt.type === "user.updated") {
    const updatedUser = await User.findOneAndUpdate(
      { clerkUserId: id },
      {
        username: username || email_addresses[0].email_address,
        email: email_addresses[0].email_address,
        img: profile_image_url,
      },
      { new: true }
    );

    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json({ message: "User updated successfully" });
  }

  if (evt.type === "user.deleted") {
    const deletedUser = await User.findOneAndDelete({ clerkUserId: id });

    if (!deletedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json({ message: "User deleted successfully" });
  }

  return res.status(200).json({ message: "Event ignored" });
};
