const multer = require('multer');
const { CloudinaryStorage } = require('multer-storage-cloudinary'); // Fix import
const cloudinary = require('cloudinary').v2; // Ensure cloudinary v2 is used
require('dotenv').config();

// Configure Cloudinary
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
});

// Configure Storage for Multer
const storage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
        folder: 'uploads',
        format: async (req, file) => 'png', // Default to PNG
        public_id: (req, file) => file.originalname.split('.')[0] // Fix public_id generation
    }
});

const cloudinaryFileUploader = multer({ storage: storage });

module.exports = {
    cloudinaryFileUploader
};
