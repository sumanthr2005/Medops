import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PromptForm } from '../components/PromptForm';
import { RoadmapGraph } from '../components/roadmap/RoadmapGraph';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { ErrorMessage } from '../components/ErrorMessage';
import { useRoadmap } from '../hooks/useRoadmap';

export function RoadmapPage() {
  const { roadmap, loading, error, generateRoadmap } = useRoadmap();
  const [genLoading, setGenLoading] = useState(false);

  const handleGenerate = async (goal) => {
    setGenLoading(true);
    try {
      await generateRoadmap(goal);
    } finally {
      setGenLoading(false);
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-6">
      <section className="max-w-2xl mx-auto mb-8">
        <h1 className="text-2xl font-bold text-text-dark mb-2">AI Learning Roadmap</h1>
        <p className="text-gray-600 mb-4">Enter a career goal or topic to get a visual learning path.</p>
        <PromptForm
          onSubmit={handleGenerate}
          loading={genLoading}
          placeholder="e.g. Become a Machine Learning Engineer"
        />
        {error && <ErrorMessage message={error} className="mt-4" />}
      </section>

      {loading && !roadmap && (
        <div className="flex justify-center py-12"><LoadingSpinner size="lg" /></div>
      )}

      {roadmap && (
        <section className="max-w-5xl mx-auto">
          <RoadmapGraph stages={roadmap.stages || []} title={roadmap.title} />
        </section>
      )}

      {!loading && !roadmap && !genLoading && (
        <p className="text-center text-gray-500">Enter a goal above to generate your roadmap.</p>
      )}
    </motion.div>
  );
}
