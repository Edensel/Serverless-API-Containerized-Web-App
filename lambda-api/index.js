exports.handler = async (event) => {
    console.log("Lambda invoked with event:", JSON.stringify(event, null, 2));
    
    let body = {};
    if (event.body) {
        try {
            body = JSON.parse(event.body);
        } catch (e) {
            body = { raw: event.body };
        }
    }
    
    const submissionId = 'AWS-' + Date.now() + '-' + Math.random().toString(36).substring(2, 8);
    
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
            classInfo: {
                className: "AWS DevOps Course",
                totalStudents: 22,
                currentWeek: 6,
                mentor: "Nahashon Kimani",
                mentorRating: 5.0
            },
            receivedData: body
        })
    };
};