const mongoose = require('mongoose');

async function testIdGeneration() {
  try {
    await mongoose.connect('mongodb://127.0.0.1:27017/learn-v3');
    console.log('Connected to MongoDB');
    
    // 创建一个简单的测试Schema
    const TestSchema = new mongoose.Schema({
      name: String
    });
    
    const TestModel = mongoose.model('Test', TestSchema);
    
    // 创建文档（不提供_id）
    const testDoc = new TestModel({ name: '测试文档' });
    console.log('创建前 _id:', testDoc._id); // 应该是undefined
    
    // 保存文档
    const savedDoc = await testDoc.save();
    console.log('保存后 _id:', savedDoc._id); // MongoDB自动生成的ObjectId
    console.log('_id 类型:', typeof savedDoc._id);
    console.log('_id 字符串:', savedDoc._id.toString());
    
    await mongoose.connection.close();
  } catch (error) {
    console.error('Error:', error);
  }
}

testIdGeneration();