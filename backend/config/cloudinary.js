import { v2 as cloudinary } from "cloudinary";

const connectCloudinary = async () => {
  cloudinary.config(); // CLOUDINARY_URL se auto-configure ho jayega
  console.log(cloudinary.config());
};

export default connectCloudinary;