'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { MapPin, Users, Calendar, TrendingUp } from 'lucide-react'
import { Navigation } from '@/components/navigation'

export default function HomePage() {
  const [userType] = useState<'avulso' | 'organizer' | 'owner'>('avulso')

  const nearbyGames = [
    {
      id: 1,
      sport: 'Basketball',
      location: 'Central Park Court 3',
      distance: '0.8 km away',
      time: 'Today at 6:00 PM',
      players: '8/10',
      skillLevel: 'Intermediate',
      image: '/basketball-game-court.jpg',
    },
    {
      id: 2,
      sport: 'Football',
      location: 'Riverside Field A',
      distance: '1.2 km away',
      time: 'Today at 7:00 PM',
      players: '12/12',
      skillLevel: 'Beginner',
      image: '/football-field-game.jpg',
    },
    {
      id: 3,
      sport: 'Volleyball',
      location: 'Beach Court West',
      distance: '2.1 km away',
      time: 'Tomorrow at 5:00 PM',
      players: '5/8',
      skillLevel: 'All Levels',
      image: '/beach-volleyball-game.png',
    },
  ]

  const nextMatches = [
    {
      id: 1,
      sport: 'Basketball',
      team: 'Downtown Ballers',
      opponent: 'City Hustlers',
      location: 'Central Park Court 3',
      time: 'Tomorrow at 6:00 PM',
      players: '10/10',
      skillLevel: 'Intermediate',
      image: '/basketball-game-court.jpg',
    },
    {
      id: 2,
      sport: 'Football',
      team: 'Riverside United',
      opponent: 'North Side FC',
      location: 'Riverside Field A',
      time: 'Friday at 7:00 PM',
      players: '12/12',
      skillLevel: 'Beginner',
      image: '/football-field-game.jpg',
    },
    {
      id: 3,
      sport: 'Volleyball',
      team: 'Beach Legends',
      opponent: 'Sand Warriors',
      location: 'Beach Court West',
      time: 'Saturday at 5:00 PM',
      players: '8/8',
      skillLevel: 'All Levels',
      image: '/beach-volleyball-game.png',
    },
  ]

  const topPlayers = [
    { id: 1, name: 'João Silva', rating: 4.8, games: 45, sport: 'Basketball' },
    { id: 2, name: 'Maria Santos', rating: 4.9, games: 38, sport: 'Football' },
    { id: 3, name: 'Carlos Oliveira', rating: 4.7, games: 52, sport: 'Volleyball' },
  ]

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Navigation Header */}
      <header className="bg-card border-b border-border sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-foreground">Resenha</h1>
          <div className="flex items-center gap-3">
            <Link href="/profile">
              <Button
                variant="outline"
                className="bg-transparent border-border text-foreground hover:bg-muted"
              >
                Profile
              </Button>
            </Link>
            <Link href="/create-match">
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                Create Game
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Search & Filter Section */}
        <div className="mb-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <input
              type="text"
              placeholder="Search sports, locations..."
              className="col-span-1 md:col-span-2 px-4 py-3 bg-card border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <select className="px-4 py-3 bg-card border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary">
              <option>Distance: 5 km</option>
              <option>Distance: 10 km</option>
              <option>Distance: 25 km</option>
            </select>
            <select className="px-4 py-3 bg-card border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary">
              <option>All Sports</option>
              <option>Basketball</option>
              <option>Football</option>
              <option>Volleyball</option>
            </select>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12">
          <Card className="bg-card border-border p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm font-medium">Games Near You</p>
                <p className="text-3xl font-bold text-foreground mt-2">24</p>
              </div>
              <MapPin className="w-12 h-12 text-primary opacity-20" />
            </div>
          </Card>
          <Card className="bg-card border-border p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm font-medium">Your Teammates</p>
                <p className="text-3xl font-bold text-foreground mt-2">12</p>
              </div>
              <Users className="w-12 h-12 text-accent opacity-20" />
            </div>
          </Card>
          <Card className="bg-card border-border p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm font-medium">Games This Month</p>
                <p className="text-3xl font-bold text-foreground mt-2">8</p>
              </div>
              <Calendar className="w-12 h-12 text-primary opacity-20" />
            </div>
          </Card>
          <Card className="bg-card border-border p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm font-medium">Your Rank</p>
                <p className="text-3xl font-bold text-foreground mt-2">#542</p>
              </div>
              <TrendingUp className="w-12 h-12 text-accent opacity-20" />
            </div>
          </Card>
        </div>

        {/* Nearby Games Section */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-foreground">Games Near You</h2>
            <Link href="/games" className="text-primary hover:text-primary/90 font-semibold text-sm">
              View All
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {nearbyGames.map((game) => (
              <Card key={game.id} className="bg-card border-border overflow-hidden hover:border-primary transition cursor-pointer group">
                <div className="relative h-40 bg-muted overflow-hidden">
                  <img
                    src={game.image || "/placeholder.svg"}
                    alt={game.sport}
                    className="w-full h-full object-cover group-hover:scale-105 transition"
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-lg font-bold text-foreground mb-2">{game.sport}</h3>
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="w-4 h-4" />
                      {game.location}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="w-4 h-4" />
                      {game.time}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Users className="w-4 h-4" />
                      {game.players} • {game.skillLevel}
                    </div>
                  </div>
                  <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold">
                    Join Game
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>

        <div className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-foreground">Your Next Matches</h2>
            <Link href="/matches" className="text-primary hover:text-primary/90 font-semibold text-sm">
              View All
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {nextMatches.map((match) => (
              <Card key={match.id} className="bg-card border-border overflow-hidden hover:border-primary transition cursor-pointer group">
                <div className="relative h-40 bg-muted overflow-hidden">
                  <img
                    src={match.image || "/placeholder.svg"}
                    alt={match.sport}
                    className="w-full h-full object-cover group-hover:scale-105 transition"
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-lg font-bold text-foreground mb-1">{match.sport}</h3>
                  <p className="text-sm text-primary font-semibold mb-3">{match.team} vs {match.opponent}</p>
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="w-4 h-4" />
                      {match.location}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="w-4 h-4" />
                      {match.time}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Users className="w-4 h-4" />
                      {match.players} • {match.skillLevel}
                    </div>
                  </div>
                  <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold">
                    View Details
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Top Players Section */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-foreground">Top Players This Month</h2>
            <Link href="/rankings" className="text-primary hover:text-primary/90 font-semibold text-sm">
              Full Rankings
            </Link>
          </div>
          <Card className="bg-card border-border overflow-hidden">
            <div className="space-y-1">
              {topPlayers.map((player, index) => (
                <div
                  key={player.id}
                  className="flex items-center justify-between p-4 hover:bg-muted/50 transition border-b border-border last:border-b-0"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-sm">
                      {index + 1}
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">{player.name}</p>
                      <p className="text-sm text-muted-foreground">{player.sport}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6 text-right">
                    <div>
                      <p className="font-bold text-foreground">{player.rating}</p>
                      <p className="text-xs text-muted-foreground">Rating</p>
                    </div>
                    <div>
                      <p className="font-bold text-foreground">{player.games}</p>
                      <p className="text-xs text-muted-foreground">Games</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </main>

      {/* Navigation Component */}
      <Navigation />
    </div>
  )
}
