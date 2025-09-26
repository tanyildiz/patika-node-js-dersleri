import mongoose from 'mongoose';
const { Schema } = mongoose;

const PhotoSchema = new Schema({
  title: String,
  subtitle: String,
  description: String,
  image: URL,
  dateCreated: {
    type: Date,
    default: Date.now,
  },
});

const Photo = mongoose.model('Photo', PhotoSchema);

export default Photo;