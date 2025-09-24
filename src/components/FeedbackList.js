export default function FeedbackList({ feedback }) {
  if (feedback.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Recent Feedback
        </h2>
        <div className="text-center py-8">
          <p className="text-gray-500">
            No feedback submitted yet. Be the first to share!
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-4">Recent Feedback</h2>

      <div className="space-y-4 max-h-96 overflow-y-auto">
        {feedback.map((item, index) => (
          <div
            key={index}
            className="border-b border-gray-200 pb-4 last:border-b-0 last:pb-0"
          >
            <div className="flex justify-between items-start mb-2">
              <h3 className="font-semibold text-gray-900">{item.name}</h3>
              <span className="text-sm text-gray-500">
                {new Date(item.timestamp).toLocaleDateString()}
              </span>
            </div>
            <p className="text-sm text-gray-600 mb-1">{item.email}</p>
            <p className="text-gray-700 mt-2">{item.feedback}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
