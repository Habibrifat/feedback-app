"use client";

import { useState, useEffect } from "react";
import FeedbackForm from "../components/FeedbackForm";
import FeedbackList from "../components/FeedbackList";

export default function Home() {
  const [feedbackItems, setFeedbackItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch feedback on component mount
  useEffect(() => {
    fetchFeedback();
  }, []);

  const fetchFeedback = async () => {
    try {
      const response = await fetch("/api/feedback");
      if (response.ok) {
        const data = await response.json();
        setFeedbackItems(data.feedback);
      }
    } catch (error) {
      console.error("Error fetching feedback:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFeedbackSubmit = async (feedbackData) => {
    try {
      const response = await fetch("/api/feedback", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(feedbackData),
      });

      if (response.ok) {
        // Refresh the feedback list
        fetchFeedback();
      } else {
        console.error("Failed to submit feedback");
      }
    } catch (error) {
      console.error("Error submitting feedback:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Feedback App
          </h1>
          <p className="text-lg text-gray-600">Share your feedback with us</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <FeedbackForm onSubmit={handleFeedbackSubmit} />
          </div>

          <div>
            {isLoading ? (
              <div className="text-center py-8">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                <p className="mt-4 text-gray-600">Loading feedback...</p>
              </div>
            ) : (
              <FeedbackList feedback={feedbackItems} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// Local Storage Version

// "use client";

// import FeedbackForm from "../components/FeedbackForm";
// import FeedbackList from "../components/FeedbackList";
// import { useFeedback } from "../hooks/useFeedback";

// export default function Home() {
//   const { feedback, isLoading, addFeedback } = useFeedback();

//   const handleFeedbackSubmit = async (feedbackData) => {
//     addFeedback(feedbackData);
//   };

//   return (
//     <div className="min-h-screen bg-gray-50 py-8">
//       <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="text-center mb-12">
//           <h1 className="text-4xl font-bold text-gray-900 mb-4">
//             Feedback App
//           </h1>
//           <p className="text-lg text-gray-600">Share your feedback with us</p>
//         </div>

//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
//           <div>
//             <FeedbackForm onSubmit={handleFeedbackSubmit} />
//           </div>

//           <div>
//             {isLoading ? (
//               <div className="text-center py-8">
//                 <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
//                 <p className="mt-4 text-gray-600">Loading feedback...</p>
//               </div>
//             ) : (
//               <FeedbackList feedback={feedback} />
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
