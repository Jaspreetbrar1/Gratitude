import dynamic from 'next/dynamic'

const GratitudeJournal = dynamic(() => import('../components/GratitudeJournal'), {
  ssr: false,
  loading: () => (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      backgroundColor: '#F5F1ED',
      fontFamily: 'system-ui, sans-serif'
    }}>
      <div style={{ textAlign: 'center' }}>
        <h1 style={{ fontSize: '2rem', color: '#5A4A3A', marginBottom: '1rem' }}>
          ✨ Loading Your Gratitude Journal ✨
        </h1>
        <p style={{ color: '#8B6F47' }}>Just a moment...</p>
      </div>
    </div>
  )
})

export default function Home() {
  return <GratitudeJournal />
}
