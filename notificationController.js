let notifications = [
  {
    id: 1,
    message: "Placement Drive",
    isRead: false
  },
  {
    id: 2,
    message: "Exam Results",
    isRead: true
  }
];

exports.getNotifications = (req, res) => {
  res.json(notifications);
};

exports.getUnreadNotifications = (req, res) => {
  res.json(
    notifications.filter(n => !n.isRead)
  );
};

exports.markAsRead = (req, res) => {
  const id = Number(req.params.id);

  const notification =
    notifications.find(n => n.id === id);

  if (!notification) {
    return res.status(404).json({
      message: "Notification not found"
    });
  }

  notification.isRead = true;

  res.json(notification);
};

exports.deleteNotification = (req, res) => {
  const id = Number(req.params.id);

  notifications = notifications.filter(
    n => n.id !== id
  );

  res.json({
    message: "Deleted successfully"
  });
};

exports.getUnreadCount = (req, res) => {
  res.json({
    unreadCount:
      notifications.filter(n => !n.isRead)
        .length
  });
};