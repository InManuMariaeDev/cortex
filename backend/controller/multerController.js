const imageUploadController = (req, res) => {
  if (!req.file) return res.status(400).send("No file uploaded");

  // Build file URL
  const fileUrl = `http://localhost:8000/uploads/${req.file.filename}`;

  res.json({
    filename: req.file.originalname,
    url: fileUrl
  });
};

module.exports = imageUploadController;
