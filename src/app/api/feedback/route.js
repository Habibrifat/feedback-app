// // In-memory storage (for demonstration purposes)
// // In a real application, you'd want to use a proper database
// let feedbackStorage = [];

// export async function GET() {
//   try {
//     // Return feedback sorted by timestamp (newest first)
//     const sortedFeedback = [...feedbackStorage].sort(
//       (a, b) => new Date(b.timestamp) - new Date(a.timestamp)
//     );

//     return Response.json({
//       success: true,
//       feedback: sortedFeedback,
//     });
//   } catch (error) {
//     return Response.json(
//       { success: false, error: "Failed to fetch feedback" },
//       { status: 500 }
//     );
//   }
// }

// export async function POST(request) {
//   try {
//     const { name, email, feedback } = await request.json();

//     // Basic validation
//     if (!name || !email || !feedback) {
//       return Response.json(
//         { success: false, error: "All fields are required" },
//         { status: 400 }
//       );
//     }

//     // Email validation
//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     if (!emailRegex.test(email)) {
//       return Response.json(
//         { success: false, error: "Invalid email format" },
//         { status: 400 }
//       );
//     }

//     // Create new feedback item
//     const newFeedback = {
//       id: Date.now().toString(),
//       name,
//       email,
//       feedback,
//       timestamp: new Date().toISOString(),
//     };

//     // Add to storage
//     feedbackStorage.push(newFeedback);

//     return Response.json(
//       { success: true, feedback: newFeedback },
//       { status: 201 }
//     );
//   } catch (error) {
//     return Response.json(
//       { success: false, error: "Failed to submit feedback" },
//       { status: 500 }
//     );
//   }
// }

// In-memory storage
let feedbackStorage = [];

export async function GET() {
  try {
    const sortedFeedback = [...feedbackStorage].sort(
      (a, b) => new Date(b.timestamp) - new Date(a.timestamp)
    );

    return Response.json({
      success: true,
      feedback: sortedFeedback,
    });
  } catch (error) {
    return Response.json(
      { success: false, error: "Failed to fetch feedback" },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const { name, email, feedback } = await request.json();

    if (!name || !email || !feedback) {
      return Response.json(
        { success: false, error: "All fields are required" },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return Response.json(
        { success: false, error: "Invalid email format" },
        { status: 400 }
      );
    }

    const newFeedback = {
      id: Date.now().toString(),
      name,
      email,
      feedback,
      timestamp: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    feedbackStorage.push(newFeedback);

    return Response.json(
      { success: true, feedback: newFeedback },
      { status: 201 }
    );
  } catch (error) {
    return Response.json(
      { success: false, error: "Failed to submit feedback" },
      { status: 500 }
    );
  }
}
