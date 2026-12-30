import { Award, Flame, Trophy } from 'lucide-react'
import { Badge } from '../../components/ui/index.jsx'
import { initialLeaderboard } from '../../data/seedData.js'
import '../../styles/app-pages.css'

const achievements = [
  { id: 'ach1', title: 'First Lesson Completed', description: 'Finish any lesson in the player.', unlocked: true },
  { id: 'ach2', title: '7-Day Learning Streak', description: 'Study for 7 consecutive days.', unlocked: true },
  { id: 'ach3', title: 'Quiz Ace', description: 'Score 100% on a course quiz.', unlocked: false },
  { id: 'ach4', title: 'Course Graduate', description: 'Complete every lesson in a course.', unlocked: false },
]

function LeaderboardPage() {
  return (
    <main className="sf-page">
      <header className="sf-page-header">
        <div>
          <span className="sf-kicker">GAMIFICATION · DEMO DATA</span>
          <h1>Leaderboard &amp; Achievements</h1>
          <p>Celebrate weekly streaks, completed courses, and learning milestones.</p>
        </div>
      </header>

      <div className="sf-table-wrap">
        <table className="sf-table" aria-label="Learner leaderboard">
          <thead>
            <tr>
              <th scope="col">Rank</th>
              <th scope="col">Learner</th>
              <th scope="col">Points</th>
              <th scope="col">Streak</th>
              <th scope="col">Completed</th>
            </tr>
          </thead>
          <tbody>
            {initialLeaderboard.map((entry, idx) => (
              <tr key={entry.id}>
                <td><strong>#{idx + 1}</strong></td>
                <td><Trophy size={14} style={{ display: 'inline', marginRight: 6 }} aria-hidden="true" /> {entry.name}</td>
                <td>{entry.points.toLocaleString('en-US')} pts</td>
                <td><Flame size={14} style={{ display: 'inline', marginRight: 4 }} aria-hidden="true" /> {entry.streak} days</td>
                <td>{entry.completedCourses}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <section className="sf-grid-auto" aria-label="Achievements">
        {achievements.map((item) => (
          <article className="sf-card" key={item.id}>
            <div className="sf-row-actions" style={{ justifyContent: 'space-between' }}>
              <Award size={18} style={{ color: item.unlocked ? 'var(--purple)' : 'var(--muted)' }} aria-hidden="true" />
              <Badge variant={item.unlocked ? 'success' : 'neutral'}>{item.unlocked ? 'Unlocked' : 'Locked'}</Badge>
            </div>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </article>
        ))}
      </section>
    </main>
  )
}

export default LeaderboardPage
