const mongoose = require('mongoose');

async function cleanIndex() {
  try {
    // 连接到MongoDB
    await mongoose.connect('mongodb://127.0.0.1:27017/learn-v3');
    console.log('Connected to MongoDB');

    // 获取users集合
    const usersCollection = mongoose.connection.db.collection('users');

    // 列出所有索引
    const indexes = await usersCollection.indexInformation();
    console.log('Current indexes:', Object.keys(indexes));

    // 检查是否存在email_1索引
    if (indexes.email_1) {
      console.log('Found email_1 index, attempting to drop...');
      await usersCollection.dropIndex('email_1');
      console.log('email_1 index dropped successfully');
    } else {
      console.log('email_1 index not found');
    }

    // 重新列出索引确认
    const newIndexes = await usersCollection.indexInformation();
    console.log('Indexes after cleanup:', Object.keys(newIndexes));

    await mongoose.connection.close();
    console.log('Connection closed');
  } catch (error) {
    console.error('Error:', error);
  }
}

cleanIndex();
