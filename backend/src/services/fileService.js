export const processUploadedFile = async (file) => {
  if (!file) {
    throw new Error('No file provided');
  }

  // Return file information summary
  return {
    filename: file.filename,
    originalName: file.originalname,
    path: file.path,
    size: file.size,
    mimetype: file.mimetype
  };
};
