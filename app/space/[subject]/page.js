import SubjectSpaceClient from './SpaceClient';

export function generateStaticParams() {
  return ['philosophy', 'games', 'colors', 'science', 'music', 'life'].map(subject => ({ subject }));
}

export default async function SubjectSpacePage({ params }) {
  const { subject } = await params;
  return <SubjectSpaceClient subject={subject} />;
}
