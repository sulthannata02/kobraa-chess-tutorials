import React from 'react';
import { notFound } from 'next/navigation';
import LessonViewer from '@/components/LessonViewer';
import { LESSONS } from '@/data/lessons';

export function generateStaticParams() {
  return LESSONS.filter((l) => l.category === 'basics').map((lesson) => ({
    slug: lesson.slug,
  }));
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function DasarLessonPage({ params }: PageProps) {
  const { slug } = await params;
  const basicLessons = LESSONS.filter((l) => l.category === 'basics');
  const currentIndex = basicLessons.findIndex((l) => l.slug === slug);

  if (currentIndex === -1) {
    notFound();
  }

  const lesson = basicLessons[currentIndex];
  const prevLesson = currentIndex > 0 ? basicLessons[currentIndex - 1] : undefined;
  const nextLesson = currentIndex < basicLessons.length - 1 ? basicLessons[currentIndex + 1] : undefined;

  return (
    <LessonViewer
      lesson={lesson}
      prevLesson={prevLesson}
      nextLesson={nextLesson}
      backHref="/dasar"
      backLabel="Daftar Dasar Catur"
    />
  );
}
