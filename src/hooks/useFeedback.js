"use client";

import { useState, useEffect } from "react";

export function useFeedback() {
  const [feedback, setFeedback] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Load feedback from localStorage on component mount
    const storedFeedback = localStorage.getItem("feedback");
    if (storedFeedback) {
      setFeedback(JSON.parse(storedFeedback));
    }
    setIsLoading(false);
  }, []);

  const addFeedback = (newFeedback) => {
    const feedbackWithId = {
      ...newFeedback,
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
    };

    const updatedFeedback = [feedbackWithId, ...feedback];
    setFeedback(updatedFeedback);
    localStorage.setItem("feedback", JSON.stringify(updatedFeedback));
  };

  return {
    feedback,
    isLoading,
    addFeedback,
  };
}
