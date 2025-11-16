'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Trophy, Users, TrendingUp } from 'lucide-react'
import { Navigation } from '@/components/navigation'

export default function RankingsPage() {
  const [filter, setFilter] = useState('all')

  const allPlayers = [
    { id: 1, name: 'João Silva', rating: 4.8, games: 45, sport: 'Basketball', rank: 1 },
    { id: 2, name: 'Maria Santos', rating: 4.9, games: 38, sport: 'Football', rank: 2 },
    { id: 3, name: 'Carlos Oliveira', rating: 4.7, games: 52, sport: 'Volleyball', rank: 3 },
    { id: 4, name: 'Ana Costa', rating: 4.6, games: 41, sport: 'Tennis', rank: 4 },
    { id: 5, name: 'Lucas Martins', rating: 4.5, games: 39, sport: 'Basketball', rank: 5 },
    { id: 6, name: 'Fernanda Souza', rating: 4.4, games: 33, sport: 'Football', rank: 6 },
    { id: 7, name: 'Rafael Costa', rating: 4.3, games: 47, sport: 'Volleyball', rank: 7 },
    { id: 8, name: 'Beatriz Silva', rating: 4.2, games: 29, sport: 'Tennis', rank: 8 },
    { id: 9, name: 'Pedro Alves', rating: 4.1, games: 51, sport: 'Basketball', rank: 9 },
    { id: 10, name: 'Camila Rocha', rating: 4.0, games: 35, sport: 'Football', rank: 10 },
  ]

  const sports = ['All', 'Basketball', 'Football', 'Volleyball', 'Tennis']
  const filteredPlayers = filter === 'all' ? allPlayers : allPlayers.filter(p => p.sport === filter)

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center gap-3 mb-4">
            <Trophy className="w-8 h-8 text-primary" />
            <h1 className="text-2xl font-bold text-foreground">Global Rankings</h1>
          </div>
          <p className="text-muted-foreground text-sm">Top players ranked by skill and participation</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Sport Filter */}
        <div className="flex gap-2 mb-8 flex-wrap">
          {sports.map((sport) => (
            <button
              key={sport}
              onClick={() => setFilter(sport === 'All' ? 'all' : sport)}
              className={`px-4 py-2 rounded-lg font-medium transition ${
                (sport === 'All' && filter === 'all') || filter === sport
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-card border border-border text-foreground hover:bg-muted'
              }`}
            >
              {sport}
            </button>
          ))}
        </div>

        {/* Rankings Table */}
        <Card className="bg-card border-border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/30">
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">#</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Player</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Sport</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-foreground">Rating</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-foreground">Games</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-foreground">Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredPlayers.map((player, index) => (
                  <tr key={player.id} className="border-b border-border hover:bg-muted/30 transition">
                    <td className="px-6 py-4">
                      <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-sm">
                        {index + 1}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <p className="font-semibold text-foreground">{player.name}</p>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-muted-foreground">{player.sport}</span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <div className="flex items-center justify-center gap-1">
                        <TrendingUp className="w-4 h-4 text-primary" />
                        <span className="font-bold text-foreground">{player.rating}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="font-semibold text-foreground">{player.games}</span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Button variant="outline" className="bg-transparent border-border text-foreground hover:bg-muted text-sm">
                        View Profile
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </main>

      <Navigation />
    </div>
  )
}
