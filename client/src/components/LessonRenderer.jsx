import React from 'react';
import { HeadingBlock } from './blocks/HeadingBlock';
import { ParagraphBlock } from './blocks/ParagraphBlock';
import { CodeBlock } from './blocks/CodeBlock';
import { VideoBlock } from './blocks/VideoBlock';
import { MCQBlock } from './blocks/MCQBlock';

const blockMap = {
  heading: HeadingBlock,
  paragraph: ParagraphBlock,
  code: CodeBlock,
  video: VideoBlock,
  mcq: MCQBlock,
};

export function LessonRenderer({ contentBlocks = [], onQuizComplete }) {
  return (
    <div className="space-y-6">
      {contentBlocks.map((block, i) => {
        const Component = blockMap[block.type] || ParagraphBlock;
        return (
          <Component
            key={i}
            block={block}
            onQuizComplete={block.type === 'mcq' ? onQuizComplete : undefined}
          />
        );
      })}
    </div>
  );
}
