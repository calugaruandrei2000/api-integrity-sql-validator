const axios = require('axios');

const API_BASE = 'https://jsonplaceholder.typicode.com';

async function testEcomPipeline() {
    console.log("--- Starting API Integrity Check ---");
    
    const res = await axios.get(`${API_BASE}/posts/1`);
    const schema = ['userId', 'id', 'title', 'body'];
    
    const isValid = schema.every(key => Object.keys(res.data).includes(key));
    
    if (isValid && res.status === 200) {
        console.log("✔ Schema Validation Passed");
    } else {
        throw new Error("❌ Data Integrity Compromised");
    }

    const start = Date.now();
    await axios.get(`${API_BASE}/comments?postId=1`);
    const duration = Date.now() - start;
    
    if (duration < 500) {
        console.log(`✔ Performance Check Passed: ${duration}ms`);
    } else {
        console.warn(`⚠ Performance Warning: ${duration}ms`);
    }
}

testEcomPipeline().catch(err => console.error(err));
