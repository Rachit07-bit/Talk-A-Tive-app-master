import React from 'react';
import { motion } from 'framer-motion';
import {
  MessageCircle,
  Smile,
  ImageIcon,
  Smartphone,
} from 'lucide-react';

const features = [
  {
    icon: <MessageCircle className="text-blue-500 w-8 h-8" />,
    title: 'Realtime Chat',
    description: 'Send and receive messages instantly with blazing fast WebSocket communication.',
  },
  {
    icon: <Smile className="text-yellow-500 w-8 h-8" />,
    title: 'Emoji Support',
    description: 'Add fun to your chats with built-in emoji picker for expressing yourself freely.',
  },
  {
    icon: <ImageIcon className="text-pink-500 w-8 h-8" />,
    title: 'Image Sharing',
    description: 'Upload and download images directly in your conversation thread.',
  },
  {
    icon: <Smartphone className="text-purple-500 w-8 h-8" />,
    title: 'Responsive UI',
    description: 'Enjoy a beautiful and consistent experience on mobile, tablet, or desktop.',
  },
];

const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.15,
      duration: 0.5,
      ease: 'easeOut',
    },
  }),
};

export default function Content() {
  return (
    <motion.div
      className="flex flex-col gap-6 max-w-3xl px-4 mx-auto"
      initial="hidden"
      animate="visible"
      variants={{
        visible: {
          transition: {
            staggerChildren: 0.15,
          },
        },
      }}
    >
      {/* Title and subtitle */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="text-center"
      >
        <h1 className="text-4xl font-bold text-primary">Welcome to Talkative</h1>
        <p className="mt-2 text-base-content/70 text-sm sm:text-base">
          A lightning-fast, emoji-powered, image-ready chat platform.
        </p>
      </motion.div>

      {/* Feature list */}
      {features.map((feature, index) => (
        <motion.div
          key={index}
          custom={index}
          variants={fadeIn}
          whileHover={{
            scale: 1.03,
            boxShadow: '0 12px 30px rgba(0,0,0,0.08)',
          }}
          className="flex items-start gap-4 p-4 bg-base-100 rounded-xl shadow transition-all"
        >
          <div className="shrink-0">{feature.icon}</div>
          <div>
            <h3 className="text-lg font-semibold">{feature.title}</h3>
            <p className="text-sm text-base-content/60">{feature.description}</p>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}
