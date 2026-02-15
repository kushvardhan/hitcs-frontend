import React, { useRef, useState, useEffect } from "react";
import {
  motion,
  useSpring,
  useMotionValue,
  animate,
  MotionValue,
} from "framer-motion";

interface Review {
  id: number;
  name: string;
  role: string;
  review: string;
}

const reviews: Review[] = [
  { id: 1, name: 'Alice Johnson', role: 'CEO at TechFlow', review: 'The attention to detail is simply unmatched. Our conversion rates spiked by 40%.' },
  { id: 2, name: 'Mark Wilson', role: 'Product Manager', review: 'Working with this team felt like having an extra set of genius hands. Flawless.' },
  { id: 3, name: 'Sophia Lee', role: 'Creative Director', review: 'Premium aesthetics combined with high performance. Rare to find both.' },
  { id: 4, name: 'John Doe', role: 'Founder', review: 'Responsive, professional, and talented. They turned our vision into a masterpiece.' },
  { id: 5, name: 'Emma Davis', role: 'Marketing Head', review: 'The UI is incredibly intuitive. Our users love the new experience.' },
  { id: 6, name: 'Liam Chen', role: 'Tech Lead', review: 'Code quality is top-notch. Integration was seamless across all platforms.' },
  { id: 7, name: 'Sarah Miller', role: 'UX Designer', review: 'Finally a team that understands that UX is just as important as the code.' },
  { id: 8, name: 'James Holt', role: 'Investor', review: 'The most impressive turnaround I have seen in a product redesign this year.' },
];

interface ReviewCardProps {
  review: Review;
}

const ReviewCard: React.FC<ReviewCardProps> = ({ review }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="relative shrink-0 w-[300px] md:w-[380px] min-h-[220px] p-6 mx-4 rounded-3xl border border-white/50 bg-white/40 backdrop-blur-xl shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] flex flex-col justify-between overflow-hidden group"
  >
    {/* Animated Gradient Background on Hover */}
    <div className="absolute inset-0 bg-gradient-to-br from-purple-100/20 via-blue-100/20 to-pink-100/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    
    <div className="relative z-10">
      <div className="flex gap-0.5 mb-4">
        {[...Array(5)].map((_, i) => (
          <svg key={i} className="w-4 h-4 text-yellow-500 fill-current" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>
      <p className="text-gray-800 text-base md:text-lg font-medium leading-relaxed italic">
        "{review.review}"
      </p>
    </div>
    
    <div className="relative z-10 mt-6">
      <h3 className="text-gray-900 font-bold text-base">{review.name}</h3>
      <p className="text-purple-600/70 text-xs font-semibold uppercase tracking-widest">{review.role}</p>
    </div>
  </motion.div>
);

const InfiniteCarousel: React.FC = () => {
  const [containerWidth, setContainerWidth] = useState(0);
  const ref = useRef<HTMLDivElement | null>(null);
  const x: MotionValue<number> = useMotionValue(0);
  
  // High damping and stiffness for that "premium" weighted feel
  const springX = useSpring(x, { damping: 40, stiffness: 200 });

  // Calculate width of one full set of reviews
  useEffect(() => {
    if (ref.current) {
      setContainerWidth(ref.current.scrollWidth / 2);
    }
  }, []);

  // Continuous Auto-scroll Logic
  useEffect(() => {
    let controls: ReturnType<typeof animate> | undefined;
    const speed = 40; // Pixels per second
    
    const startAnimation = () => {
      const currentX = x.get();
      const distanceRemaining = Math.abs(-containerWidth - currentX);
      const duration = distanceRemaining / speed;

      controls = animate(x, -containerWidth, {
        ease: "linear",
        duration: duration,
        onComplete: () => {
          x.set(0);
          startAnimation();
        }
      });
    };

    if (containerWidth > 0) {
      startAnimation();
    }

    return () => controls?.stop();
  }, [containerWidth, x]);

  // Wrap around logic for dragging
  const handleUpdate = (latest: { x: number }) => {
    const val = latest.x;
    if (val <= -containerWidth) {
      x.set(val + containerWidth);
    } else if (val > 0) {
      x.set(val - containerWidth);
    }
  };

  return (
    <section className="relative bg-[#fdfcff] py-20 overflow-hidden select-none">
      {/* Background Decorative Blobs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-100 rounded-full blur-[120px] opacity-50" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-100 rounded-full blur-[120px] opacity-50" />

      <div className="max-w-7xl mx-auto px-6 mb-20 text-center">
        <h2 className="text-4xl md:text-6xl font-extrabold text-neutral-900 tracking-tight">
          Client <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-500">Feedback</span>
        </h2>
        <p className="mt-4 text-neutral-500 font-medium">Trusted by industry leaders worldwide.</p>
      </div>

      <div className="relative">
        {/* Soft Edge Fades */}
        <div className="absolute inset-y-0 left-0 w-20 md:w-40 bg-gradient-to-r from-[#fdfcff] to-transparent z-20 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-20 md:w-40 bg-gradient-to-l from-[#fdfcff] to-transparent z-20 pointer-events-none" />

        <motion.div
          ref={ref}
          className="flex w-max cursor-grab active:cursor-grabbing"
          style={{ x: springX }}
          onUpdate={handleUpdate}
          drag="x"
          dragElastic={0.1}
        >
          {/* Double the array for seamless looping */}
          {[...reviews, ...reviews].map((review, idx) => (
            <ReviewCard key={idx} review={review} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default InfiniteCarousel;
