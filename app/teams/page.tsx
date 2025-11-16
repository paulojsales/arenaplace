'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Users, Trophy, MapPin, TrendingUp } from 'lucide-react'
import { Navigation } from '@/components/navigation'
import Link from 'next/link'

export default function TeamsPage() {
  const [filter, setFilter] = useState('all')

  const userTeams = [
    {
      id: 201,
      name: 'Court Kings',
      sport: 'Basketball',
      members: 8,
      wins: 24,
      location: 'Downtown',
      rating: 4.8,
      image: '/diverse-basketball-team.png',
    },
    {
      id: 202,
      name: 'Riverside Strikers',
      sport: 'Football',
      members: 12,
      wins: 18,
      location: 'Riverside',
      rating: 4.6,
      image: '/diverse-football-team.png',
    },
  ]

  const allTeams = [
    {
      id: 1,
      name: 'Court Kings',
      sport: 'Basketball',
      members: 8,
      wins: 24,
      location: 'Downtown',
      rating: 4.8,
      badge: 'Elite',
      image: '/diverse-basketball-team.png',
    },
    {
      id: 2,
      name: 'Riverside Strikers',
      sport: 'Football',
      members: 12,
      wins: 18,
      location: 'Riverside',
      rating: 4.6,
      badge: 'Pro',
      image: '/diverse-football-team.png',
    },
    {
      id: 3,
      name: 'Sunset Volleyball',
      sport: 'Volleyball',
      members: 6,
      wins: 14,
      location: 'Beach',
      rating: 4.4,
      badge: 'Rising',
      image: '/diverse-volleyball-team.png',
    },
    {
      id: 4,
      name: 'Tennis Elite',
      sport: 'Tennis',
      members: 4,
      wins: 32,
      location: 'Downtown Club',
      rating: 4.9,
      badge: 'Champions',
      image: '/tennis-team.jpg',
    },
  ]

  const sports = ['All', 'Basketball', 'Football', 'Volleyball', 'Tennis']

  const TeamCard = ({ team, isUserTeam }) => (
    <Card className="bg-card border-border overflow-hidden hover:border-primary transition">
      <div className="relative h-40 bg-muted overflow-hidden">
        <img
          src={team.image || "/placeholder.svg"}
          alt={team.name}
          className="w-full h-full object-cover hover:scale-105 transition"
        />
        {!isUserTeam && (
          <div className="absolute top-2 right-2 bg-accent text-accent-foreground px-3 py-1 rounded-full text-xs font-bold">
            {team.badge}
          </div>
        )}
      </div>
      <div className="p-4">
        <h3 className="text-lg font-bold text-foreground mb-1">{team.name}</h3>
        <p className="text-sm text-muted-foreground mb-4">{team.sport}</p>

        <div className="space-y-3 mb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Users className="w-4 h-4 text-primary" />
              {team.members} Members
            </div>
            <span className="font-semibold text-foreground">{team.rating}</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Trophy className="w-4 h-4 text-primary" />
              {team.wins} Wins
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="w-4 h-4 text-primary" />
            {team.location}
          </div>
        </div>

        <div className="flex gap-2">
          <Button className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold">
            View Team
          </Button>
          {!isUserTeam && (
            <Button variant="outline" className="flex-1 bg-transparent border-border text-foreground hover:bg-muted">
              Join
            </Button>
          )}
        </div>
      </div>
    </Card>
  )

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Teams</h1>
            <p className="text-muted-foreground text-sm mt-1">Browse and join teams in your area</p>
          </div>
          <Link href="/create-team">
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
              Create Team
            </Button>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-12">
          <h2 className="text-xl font-bold text-foreground mb-4">Your Teams</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {userTeams.map((team) => (
              <TeamCard key={team.id} team={team} isUserTeam={true} />
            ))}
          </div>
        </div>

        {/* Filter by Sport */}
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

        {/* Teams Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {allTeams.map((team) => (
            <TeamCard key={team.id} team={team} isUserTeam={false} />
          ))}
        </div>
      </main>

      <Navigation />
    </div>
  )
}
