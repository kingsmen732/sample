import React, { useState } from 'react';
import { Header } from '../components/Header';
import { Hero } from '../components/Hero';
import { Section } from '../components/Section';
import { Card } from '../components/Card';
import { Footer } from '../components/Footer';
import { CardModal, CardData } from '../components/CardModal';

import card1 from '../assets/card-1.jpg';
import card2 from '../assets/card-2.jpg';
import card3 from '../assets/card-3.jpg';
import card4 from '../assets/card-4.jpg';

export const Home: React.FC = () => {
  const [selectedCard, setSelectedCard] = useState<CardData | null>(null);

  const continueWatching: CardData[] = [
    { id: 1, title: 'Career Foundations', image: card1, progress: 45 },
    { id: 2, title: 'Career Foundations', image: card2, progress: 70 },
    { id: 3, title: 'Career Foundations', image: card3, progress: 20 },
    { id: 4, title: 'Career Foundations', image: card4, progress: 90 },
    { id: 5, title: 'Career Foundations', image: card1, progress: 10 },
  ];

  const foundational: CardData[] = [
    { id: 6, title: 'Career Foundations', image: card2, tag: 'recently added' },
    { id: 7, title: 'Career Foundations', image: card3 },
    { id: 8, title: 'Career Foundations', image: card4, tag: 'recommended' },
    { id: 9, title: 'Career Foundations', image: card1 },
    { id: 10, title: 'Career Foundations', image: card2 },
    { id: 11, title: 'Career Foundations', image: card3 },
  ];

  const intermediate: CardData[] = [
    { id: 12, title: 'Career Foundations', image: card4 },
    { id: 13, title: 'Career Foundations', image: card1, tag: 'recently added' },
    { id: 14, title: 'Career Foundations', image: card2 },
    { id: 15, title: 'Career Foundations', image: card3 },
    { id: 16, title: 'Career Foundations', image: card4 },
  ];

  const staffPicks: CardData[] = [
    { id: 17, title: 'Career Foundations', image: card1 },
    { id: 18, title: 'Career Foundations', image: card2 },
    { id: 19, title: 'Career Foundations', image: card3 },
    { id: 20, title: 'Career Foundations', image: card4 },
    { id: 21, title: 'Career Foundations', image: card1 },
    { id: 22, title: 'Career Foundations', image: card2 },
    { id: 23, title: 'Career Foundations', image: card3 },
    { id: 24, title: 'Career Foundations', image: card4 },
    { id: 25, title: 'Career Foundations', image: card1 },
    { id: 26, title: 'Career Foundations', image: card2 },
  ];

  const allCards = [...continueWatching, ...foundational, ...intermediate, ...staffPicks];

  const getRelatedCards = (card: CardData) => {
    return allCards.filter((c) => c.id !== card.id).slice(0, 8);
  };

  return (
    <div className="min-h-screen bg-white dark:bg-[#222222] overflow-x-hidden">
      <Header />
      <Hero />

      <div className="relative z-10 -mt-20 pb-20 space-y-2">
        <Section title="Continue watching for Aditi">
          {continueWatching.map((item, index) => (
            <Card key={item.id} {...item} variant="wide" isFirst={index === 0} onClick={() => setSelectedCard(item)} />
          ))}
        </Section>

        <Section title="Foundational Introduction">
          {foundational.map((item, index) => (
            <Card key={item.id} {...item} isFirst={index === 0} onClick={() => setSelectedCard(item)} />
          ))}
        </Section>

        <Section title="Intermediate Applications">
          {intermediate.map((item, index) => (
            <Card key={item.id} {...item} isFirst={index === 0} onClick={() => setSelectedCard(item)} />
          ))}
        </Section>

        <Section title="Staff Picks" gap="gap-12">
          {staffPicks.map((item, index) => (
            <Card key={item.id} {...item} rank={index + 1} isFirst={index === 0} onClick={() => setSelectedCard(item)} />
          ))}
        </Section>

        <Section title="Because you watched career foundations">
          {continueWatching.map((item, index) => (
            <Card key={item.id} {...item} progress={undefined} isFirst={index === 0} onClick={() => setSelectedCard(item)} />
          ))}
        </Section>
      </div>

      <Footer />

      {/* Card Detail Modal */}
      <CardModal
        card={selectedCard}
        onClose={() => setSelectedCard(null)}
        relatedCards={selectedCard ? getRelatedCards(selectedCard) : []}
        onCardClick={(card) => setSelectedCard(card)}
      />
    </div>
  );
};
