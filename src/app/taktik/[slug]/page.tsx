import React from 'react';
import { notFound } from 'next/navigation';
import LessonViewer from '@/components/LessonViewer';
import { LESSONS } from '@/data/lessons';

export function generateStaticParams() {
  return LESSONS.filter((l) => l.category === 'tactics').map((lesson) => ({
    slug: lesson.slug,
  }));
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function TaktikLessonPage({ params }: PageProps) {
  const { slug } = await params;
  const tacticLessons = LESSONS.filter((l) => l.category === 'tactics');
  const currentIndex = tacticLessons.findIndex((l) => l.slug === slug);

  if (currentIndex === -1) {
    notFound();
  }

  const lesson = tacticLessons[currentIndex];
  const prevLesson = currentIndex > 0 ? tacticLessons[currentIndex - 1] : undefined;
  const nextLesson = currentIndex < tacticLessons.length - 1 ? tacticLessons[currentIndex + 1] : undefined;

  return (
    <LessonViewer
      lesson={lesson}
      prevLesson={prevLesson}
      nextLesson={nextLesson}
      backHref="/taktik"
      backLabel="Daftar Taktik Catur"
    />
  );
}
