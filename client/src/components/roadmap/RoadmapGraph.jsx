import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { RoadmapNode } from './RoadmapNode';
import { RoadmapStageCard } from './RoadmapStageCard';

export function RoadmapGraph({ stages = [], title }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selected = stages[selectedIndex];

  return (
    <div className="space-y-6">
      {title && <h2 className="text-xl font-semibold text-text-dark">{title}</h2>}
      <div className="flex gap-4 overflow-x-auto pb-2">
        {stages.map((stage, i) => (
          <div key={i} className="flex items-center flex-shrink-0">
            <RoadmapNode
              stage={stage}
              index={i}
              isActive={selectedIndex === i}
              onClick={(_, idx) => setSelectedIndex(idx)}
            />
            {i < stages.length - 1 && (
              <svg className="w-6 h-6 text-gray-300 flex-shrink-0 mx-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            )}
          </div>
        ))}
      </div>
      {selected && (
        <motion.div key={selectedIndex} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-4">
          <RoadmapStageCard stage={selected} index={selectedIndex} />
        </motion.div>
      )}
    </div>
  );
}
