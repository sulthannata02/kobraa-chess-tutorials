import React from 'react';
import { notFound } from 'next/navigation';
import LessonViewer from '@/components/LessonViewer';
import { OPENING_LESSONS } from '@/data/openings';

export function generateStaticParams() {
  return OPENING_LESSONS.map((lesson) => ({
    slug: lesson.slug,
  }));
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function PembukaanLessonPage({ params }: PageProps) {
  const { slug } = await params;
  const currentIndex = OPENING_LESSONS.findIndex((l) => l.slug === slug);

  if (currentIndex === -1) {
    notFound();
  }

  const lesson = OPENING_LESSONS[currentIndex];
  const prevRaw = currentIndex > 0 ? OPENING_LESSONS[currentIndex - 1] : undefined;
  const nextRaw =
    currentIndex < OPENING_LESSONS.length - 1 ? OPENING_LESSONS[currentIndex + 1] : undefined;

  const prevLesson = prevRaw
    ? { id: prevRaw.id, slug: prevRaw.slug, title: prevRaw.title, category: prevRaw.category }
    : undefined;
  const nextLesson = nextRaw
    ? { id: nextRaw.id, slug: nextRaw.slug, title: nextRaw.title, category: nextRaw.category }
    : undefined;

  return (
    <LessonViewer
      lesson={lesson}
      prevLesson={prevLesson}
      nextLesson={nextLesson}
      backHref="/pembukaan"
      backLabel="Katalog Pembukaan"
    />
  );
}
