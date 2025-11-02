const mongoose = require('mongoose');

const uri = process.env.MONGO_URI;
if (!uri) {
  console.error('No MONGO_URI provided. Set the MONGO_URI environment variable and try again.');
  process.exit(2);
}

mongoose.connect(uri, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => {
  console.log('Connected to MongoDB successfully');
  return mongoose.disconnect();
}).then(() => process.exit(0))
  .catch(err => {
    console.error('Connection failed:');
    console.error(err);
    process.exit(1);
  });
