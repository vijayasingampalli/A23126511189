const express = require("express");

const router = express.Router();

const {
  getNotifications,
  getUnreadNotifications,
  markAsRead,
  deleteNotification,
  getUnreadCount
} = require("../controllers/notificationController");

router.get("/", getNotifications);

router.get("/unread", getUnreadNotifications);

router.patch("/:id/read", markAsRead);

router.delete("/:id", deleteNotification);

router.get("/count", getUnreadCount);

module.exports = router;