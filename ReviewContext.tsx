import React, { createContext, useContext, useState, useEffect } from 'react';

export interface Review {
  id: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

interface ReviewContextType {
  reviews: Review[];
  addReview: (review: Omit<Review, 'id' | 'date'>) => void;
}

const ReviewContext = createContext<ReviewContextType | undefined>(undefined);

export const ReviewProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [reviews, setReviews] = useState<Review[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem('gov_reviews');
    if (stored) {
      setReviews(JSON.parse(stored));
    } else {
      // Mock initial reviews
      const initialReviews = [
        { id: '1', userId: 'u1', userName: 'Ahmed M.', rating: 5, comment: 'Excellent service and very organized booking process.', date: new Date().toISOString() },
        { id: '2', userId: 'u2', userName: 'Sarah K.', rating: 4, comment: 'Good system, saved me a lot of time waiting in lines.', date: new Date().toISOString() }
      ];
      setReviews(initialReviews);
      localStorage.setItem('gov_reviews', JSON.stringify(initialReviews));
    }
  }, []);

  const addReview = (reviewData: Omit<Review, 'id' | 'date'>) => {
    const newReview: Review = {
      ...reviewData,
      id: Math.random().toString(36).substr(2, 9),
      date: new Date().toISOString(),
    };
    const updated = [newReview, ...reviews];
    setReviews(updated);
    localStorage.setItem('gov_reviews', JSON.stringify(updated));
  };

  return (
    <ReviewContext.Provider value={{ reviews, addReview }}>
      {children}
    </ReviewContext.Provider>
  );
};

export const useReviews = () => {
  const context = useContext(ReviewContext);
  if (!context) throw new Error('useReviews must be used within ReviewProvider');
  return context;
};
