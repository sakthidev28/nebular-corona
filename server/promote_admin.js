require('dotenv').config();
const mongoose = require('mongoose');

async function promoteToAdmin() {
    await mongoose.connect(process.env.MONGO_URI);
    const result = await mongoose.connection.db.collection('users').updateOne(
        { email: 'demo@test.com' },
        { $set: { role: 'admin' } }
    );
    console.log('Update result:', JSON.stringify(result));

    const user = await mongoose.connection.db.collection('users').findOne({ email: 'demo@test.com' });
    console.log('User after update:', JSON.stringify({ name: user.name, email: user.email, role: user.role }));

    await mongoose.disconnect();
}

promoteToAdmin().catch(console.error);
