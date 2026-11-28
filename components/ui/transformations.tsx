'use client';

import Image from 'next/image';
import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import './transformations.css';

const stories = [
  { key: 'gagan', label: 'Gagan’s story', title: 'From the gym to the stage', descriptions: ['Gagan standing in front of gym lockers', 'Gagan posing on the bodybuilding stage'] },
  {
    key: 'front', restored: true, label: 'Front-view progress', title: 'A front-view comparison',
    descriptions: ['Front-facing before photo in green shorts', 'Front-facing after photo in grey shorts'],
  },
  {
    key: 'poster', restored: true, label: 'The 17 kg story', title: '17 kg lost',
    credit: 'Result reported by 1_life_gym_and_fitness and isaneeshpt.',
    descriptions: ['Before portrait in maroon with face blurred', 'After portrait in maroon with face blurred'],
  },
  {
    key: 'profile', restored: true, label: 'Side-view progress', title: 'A side-view comparison',
    descriptions: ['Side-view before photo in blue shorts', 'Side-view after photo in black shorts'],
  },
  { key: 'essay', label: 'Independent story', title: 'A personal journey', descriptions: ['Mirror portrait in a purple top, face blurred', 'Later mirror portrait in a blue shirt, face blurred'] },
];
const essayUrl = 'https://www.indiatoday.in/health/story/no-workout-no-crash-diets-how-discipline-helped-me-lose-21-kilos-in-10-months-2839725-2025-12-22';

export default function Transformations() {
  const [selected, setSelected] = useState(0);
  const story = stories[selected];
  return (
    <section className="section transformations" id="transformations" aria-labelledby="transformation-heading">
      <div className="container transformation-layout">
        <div>
          <p className="eyebrow">Before &amp; after</p>
          <h2 id="transformation-heading">Transformation<br/>stories<span>.</span></h2>
          <div className="story-choices" role="group" aria-label="Choose a transformation">
            {stories.map((item, index) => <button key={item.key} aria-pressed={selected === index} onClick={() => setSelected(index)}>
              {item.label}<ArrowUpRight size={17} aria-hidden="true"/>
            </button>)}
          </div>
        </div>
        <div className="story-entry" key={story.key}>
          <div className="story-photos">
            {['before', 'after'].map((stage, i) => (
              <figure key={stage}>
                <Image src={`/images/transformations/${story.key}-${stage}.webp`} alt={story.descriptions[i]} width={600} height={900} sizes="(max-width: 760px) 47vw, 26vw"/>
                <figcaption>{stage}</figcaption>
              </figure>
            ))}
          </div>
          <div className="story-credit" aria-live="polite">
            <h3>{story.title}</h3>
            {story.credit && <p>{story.credit}</p>}
            {story.restored && <p>AI-assisted photo restoration.</p>}
            {story.key === 'essay' && <a href={essayUrl} target="_blank" rel="noreferrer">Read the original in India Today ↗</a>}
          </div>
        </div>
      </div>
    </section>
  );
}
