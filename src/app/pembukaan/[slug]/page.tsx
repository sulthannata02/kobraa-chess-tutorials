import React from 'react';
import { notFound } from 'next/navigation';
import LessonViewer from '@/components/LessonViewer';
import { LESSONS } from '@/data/lessons';

export function generateStaticParams() {
  return LESSONS.filter((l) => l.category === 'openings').map((lesson) => ({
    slug: lesson.slug,
  }));
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function PembukaanLessonPage({ params }: PageProps) {
  const { slug } = await params;
  const openingLessons = LESSONS.filter((l) => l.category === 'openings');
  const currentIndex = openingLessons.findIndex((l) => l.slug === slug);

  if (currentIndex === -1) {
    notFound();
  }

  const lesson = openingLessons[currentIndex];
  const prevLesson = currentIndex > 0 ? openingLessons[currentIndex - 1] : undefined;
  const nextLesson = currentIndex < openingLessons.length - 1 ? openingLessons[currentIndex + 1] : undefined;

  return (
    <LessonViewer
      lesson={lesson}
      prevLesson={prevLesson}
      nextLesson={nextLesson}
      backHref="/pembukaan"
      backLabel="Daftar Pembukaan"
    />
  );
}
