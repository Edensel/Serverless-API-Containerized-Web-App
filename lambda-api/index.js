exports.handler = async (event) => {
    // Parse the incoming data
    let body = {};
    if (event.body) {
        try {
            body = JSON.parse(event.body);
        } catch (e) {
            body = { raw: event.body };
        }
    }
    
    // Log to CloudWatch
    console.log("📝 Received submission:", JSON.stringify(body, null, 2));
    
    // Generate unique ID
    const submissionId = 'AWS-' + Date.now() + '-' + Math.random().toString(36).substring(2, 8);
    
    // Class info to return
    const classInfo = {
        className: "AWS Cloud Computing",
        totalStudents: 22,
        currentWeek: 6,
        mentor: "Nahashon Kimani",
        mentorRating: 5.0
    };
    
    return {
        statusCode: 200,
        headers: {
            "Content-Type": "application/json",
            "Access-Control-Allow-Origin": "*"
        },
        body: JSON.stringify({
            success: true,
            message: "Data successfully received and logged!",
            submissionId: submissionId,
            timestamp: new Date().toISOString(),
            classInfo: classInfo
        })
    };
};