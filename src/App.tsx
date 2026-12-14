export default function App() {
  const explorer = 'https://akashtalole.github.io/3D-Artifacts/projects/shivaji-forts/#/fort/raigad?season=monsoon&hour=9';
  return (
    <main style={{ position: 'fixed', inset: 0, width: '100%', height: '100dvh', background: '#101820' }}>
      <iframe
        title="Raigad Fort 3D Explorer"
        src={explorer}
        style={{ width: '100%', height: '100%', border: 0, display: 'block' }}
        allow="fullscreen; accelerometer; gyroscope"
        referrerPolicy="strict-origin-when-cross-origin"
      />
    </main>
  );
}
