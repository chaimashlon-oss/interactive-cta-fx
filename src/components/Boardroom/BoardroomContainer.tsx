import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RoomSelection } from './RoomSelection';
import { MeetingRoom } from './MeetingRoom';

export const BoardroomContainer = () => {
  const [activeRoom, setActiveRoom] = useState<'none' | 'sellers' | 'buyers'>('none');

  return (
    <div className="min-h-screen bg-black text-white pt-20 pb-32 overflow-hidden relative">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/5 rounded-full blur-[100px]" />
      </div>

      <AnimatePresence mode="wait">
        {activeRoom === 'none' ? (
          <motion.div
            key="selection"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.4 }}
            className="h-full"
          >
            <RoomSelection onSelect={(room) => setActiveRoom(room)} />
          </motion.div>
        ) : (
          <motion.div
            key="room"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4 }}
            className="h-full"
          >
            <MeetingRoom 
              type={activeRoom} 
              onBack={() => setActiveRoom('none')} 
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navigation Dot Indicators */}
      <div className="fixed bottom-24 left-1/2 -translate-x-1/2 flex gap-2 z-50">
        <div className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${activeRoom === 'none' ? 'bg-primary w-4' : 'bg-white/20'}`} />
        <div className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${activeRoom !== 'none' ? 'bg-primary w-4' : 'bg-white/20'}`} />
      </div>
    </div>
  );
};
