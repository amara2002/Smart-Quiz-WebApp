import bcrypt from "bcryptjs";
import mongoose from "mongoose";

mongoose.connect("mongodb+srv://amara2002:ArobiaN12002@cluster0.doatk2l.mongodb.net/smartquiz?retryWrites=true&w=majority")
  .then(async () => {
    const adminPassword = await bcrypt.hash("admin123", 10); // the password you will use to login
    const admin = { username: "admin", password: adminPassword };
    await mongoose.connection.db.collection("admins").insertOne(admin);
    console.log("✅ Admin created successfully");
    process.exit();
  })
  .catch(err => console.log(err));
