'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { MapPin, Users, Calendar, Clock, Trophy, X, Edit2 } from 'lucide-react'
import { Navigation } from '@/components/navigation'
import Link from 'next/link'

export default function MatchesPage() {
  const [filter, setFilter] = useState('all')
  const [selectedMatch, setSelectedMatch] = useState(null)
  const [isEditingMatch, setIsEditingMatch] = useState(false)
  const [editFormData, setEditFormData] = useState({
    time: '',
    location: '',
    players: '',
    skillLevel: '',
  })

  const currentUserId = 'user123' // Simulando usuário autenticado

  const userMatches = [
    {
      id: 101,
      sport: 'Basketball',
      date: 'Today',
      time: '6:00 PM',
      location: 'Central Park Court 3',
      players: '8/10',
      skillLevel: 'Intermediate',
      status: 'upcoming',
      organizer: 'João Silva',
      organizerId: 'user123', // Added organizer ID to identify if user is creator
      image: '/basketball-game-court.jpg',
      playersList: ['João Silva', 'Pedro Costa', 'Lucas Ferreira', 'André Gomes', 'Bruno Silva', 'Felipe Santos', 'Gustavo Martins', 'Henrique Alves'],
    },
    {
      id: 102,
      sport: 'Football',
      date: 'Tomorrow',
      time: '7:00 PM',
      location: 'Riverside Field A',
      players: '10/12',
      skillLevel: 'Beginner',
      status: 'upcoming',
      organizer: 'Maria Santos',
      organizerId: 'user456', // Not the current user
      image: '/football-field-game.jpg',
      playersList: ['Maria Santos', 'João Neves', 'Carlos Oliveira', 'Diego Silva', 'Eduardo Costa', 'Fernando Martins', 'Gustavo Pereira', 'Igor Mendes', 'João Carlos', 'Kevin Silva'],
    },
  ]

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

  const matches = [
    {
      id: 1,
      sport: 'Basketball',
      date: 'Today',
      time: '6:00 PM',
      location: 'Central Park Court 3',
      players: '8/10',
      skillLevel: 'Intermediate',
      status: 'upcoming',
      organizer: 'João Silva',
      organizerId: 'user789',
      image: '/basketball-game-court.jpg',
      playersList: ['João Silva', 'Pedro Costa', 'Lucas Ferreira', 'André Gomes', 'Bruno Silva', 'Felipe Santos', 'Gustavo Martins', 'Henrique Alves'],
    },
    {
      id: 2,
      sport: 'Football',
      date: 'Today',
      time: '7:00 PM',
      location: 'Riverside Field A',
      players: '12/12',
      skillLevel: 'Beginner',
      status: 'full',
      organizer: 'Maria Santos',
      organizerId: 'user456',
      image: '/football-field-game.jpg',
      playersList: ['Maria Santos', 'João Neves', 'Carlos Oliveira', 'Diego Silva', 'Eduardo Costa', 'Fernando Martins', 'Gustavo Pereira', 'Igor Mendes', 'João Carlos', 'Kevin Silva', 'Luis Mendes', 'Marcos Silva'],
    },
    {
      id: 3,
      sport: 'Volleyball',
      date: 'Tomorrow',
      time: '5:00 PM',
      location: 'Beach Court West',
      players: '5/8',
      skillLevel: 'All Levels',
      status: 'upcoming',
      organizer: 'Carlos Oliveira',
      organizerId: 'user101',
      image: '/beach-volleyball-game.png',
      playersList: ['Carlos Oliveira', 'Ana Silva', 'Bruno Costa', 'Camila Ferreira', 'Diego Santos'],
    },
    {
      id: 4,
      sport: 'Tennis',
      date: 'Tomorrow',
      time: '4:00 PM',
      location: 'Downtown Tennis Club',
      players: '3/4',
      skillLevel: 'Advanced',
      status: 'upcoming',
      organizer: 'Ana Costa',
      organizerId: 'user202',
      image: '/tennis-court-game.jpg',
      playersList: ['Ana Costa', 'Roberto Silva', 'Fernanda Gomes'],
    },
  ]

  const filteredMatches = filter === 'all' ? matches : matches.filter(m => m.status === filter)

  const handleViewDetails = (match) => {
    setSelectedMatch(match)
    setIsEditingMatch(false)
  }

  const handleEditMatch = (match) => {
    setEditFormData({
      time: match.time,
      location: match.location,
      players: match.players,
      skillLevel: match.skillLevel,
    })
    setIsEditingMatch(true)
  }

  const handleSaveMatchEdit = () => {
    if (selectedMatch) {
      const updatedMatch = {
        ...selectedMatch,
        ...editFormData,
      }
      setSelectedMatch(updatedMatch)
      setIsEditingMatch(false)
    }
  }

  const MatchDetailsModal = ({ match, isEditing, onClose }) => (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="bg-card border-border max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-card border-b border-border flex items-center justify-between p-4">
          <h2 className="text-xl font-bold text-foreground">{match.sport} Match Details</h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-muted rounded-lg transition"
          >
            <X className="w-5 h-5 text-foreground" />
          </button>
        </div>

        <div className="p-6">
          {!isEditing ? (
            <div className="space-y-6">
              {/* Match Info */}
              <div className="space-y-4">
                <h3 className="font-bold text-foreground mb-4">Match Information</h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-sm text-muted-foreground">Date</p>
                      <p className="font-semibold text-foreground">{match.date}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-sm text-muted-foreground">Time</p>
                      <p className="font-semibold text-foreground">{match.time}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-sm text-muted-foreground">Location</p>
                      <p className="font-semibold text-foreground">{match.location}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Users className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-sm text-muted-foreground">Players</p>
                      <p className="font-semibold text-foreground">{match.players} • {match.skillLevel}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Players List */}
              <div>
                <h3 className="font-bold text-foreground mb-4">Players ({match.playersList.length})</h3>
                <div className="space-y-2">
                  {match.playersList.map((player, idx) => (
                    <div key={idx} className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                      <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-sm font-bold">
                        {player.charAt(0)}
                      </div>
                      <span className="text-foreground text-sm">{player}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4 border-t border-border">
                {match.organizerId === currentUserId ? (
                  <>
                    <Button
                      onClick={() => handleEditMatch(match)}
                      className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground gap-2"
                    >
                      <Edit2 className="w-4 h-4" />
                      Edit Match
                    </Button>
                    <Button
                      onClick={onClose}
                      className="flex-1 bg-card border border-border text-foreground hover:bg-muted"
                    >
                      Close
                    </Button>
                  </>
                ) : (
                  <>
                    <Button
                      className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
                    >
                      Join Match
                    </Button>
                    <Button
                      onClick={onClose}
                      className="flex-1 bg-card border border-border text-foreground hover:bg-muted"
                    >
                      Close
                    </Button>
                  </>
                )}
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <h3 className="font-bold text-foreground mb-4">Edit Match Information</h3>
              
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Time</label>
                <input
                  type="text"
                  value={editFormData.time}
                  onChange={(e) => setEditFormData({ ...editFormData, time: e.target.value })}
                  className="w-full px-4 py-2 bg-muted border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Location</label>
                <input
                  type="text"
                  value={editFormData.location}
                  onChange={(e) => setEditFormData({ ...editFormData, location: e.target.value })}
                  className="w-full px-4 py-2 bg-muted border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Players</label>
                <input
                  type="text"
                  value={editFormData.players}
                  onChange={(e) => setEditFormData({ ...editFormData, players: e.target.value })}
                  className="w-full px-4 py-2 bg-muted border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="e.g., 8/10"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Skill Level</label>
                <select
                  value={editFormData.skillLevel}
                  onChange={(e) => setEditFormData({ ...editFormData, skillLevel: e.target.value })}
                  className="w-full px-4 py-2 bg-muted border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option>Beginner</option>
                  <option>Intermediate</option>
                  <option>Advanced</option>
                  <option>All Levels</option>
                </select>
              </div>

              <div className="flex gap-3 pt-4 border-t border-border">
                <Button
                  onClick={handleSaveMatchEdit}
                  className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
                >
                  Save Changes
                </Button>
                <Button
                  onClick={() => setIsEditingMatch(false)}
                  className="flex-1 bg-card border border-border text-foreground hover:bg-muted"
                >
                  Cancel
                </Button>
              </div>
            </div>
          )}
        </div>
      </Card>
    </div>
  )

  const MatchCard = ({ match, isUserMatch = false }) => (
    <Card
      onClick={() => handleViewDetails(match)}
      className="bg-card border-border overflow-hidden hover:border-primary transition cursor-pointer group"
    >
      <div className="relative h-40 bg-muted overflow-hidden">
        <img
          src={match.image || "/placeholder.svg"}
          alt={match.sport}
          className="w-full h-full object-cover group-hover:scale-105 transition"
        />
        <div className="absolute top-2 right-2 bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-bold">
          {match.status === 'full' ? 'FULL' : 'OPEN'}
        </div>
      </div>
      <div className="p-4">
        <h3 className="text-lg font-bold text-foreground mb-1">{match.sport}</h3>
        <p className="text-xs text-muted-foreground mb-4">by {match.organizer}</p>

        <div className="space-y-2 mb-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Calendar className="w-4 h-4 text-primary" />
            {match.date}
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="w-4 h-4 text-primary" />
            {match.time}
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="w-4 h-4 text-primary" />
            {match.location}
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Users className="w-4 h-4 text-primary" />
            {match.players} • {match.skillLevel}
          </div>
        </div>

        <Button
          className={`w-full font-semibold ${
            match.status === 'full' && !isUserMatch
              ? 'bg-muted text-muted-foreground cursor-not-allowed'
              : 'bg-primary hover:bg-primary/90 text-primary-foreground'
          }`}
          disabled={match.status === 'full' && !isUserMatch}
          onClick={(e) => {
            e.stopPropagation()
            handleViewDetails(match)
          }}
        >
          {isUserMatch ? 'View Details' : match.status === 'full' ? 'Match Full' : 'Join Game'}
        </Button>
      </div>
    </Card>
  )

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Matches</h1>
            <p className="text-muted-foreground text-sm mt-1">Find and join upcoming games</p>
          </div>
          <Link href="/create-match">
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
              Create Match
            </Button>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-12">
          <h2 className="text-xl font-bold text-foreground mb-4">Your Matches</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {userMatches.map((match) => (
              <MatchCard key={match.id} match={match} isUserMatch={true} />
            ))}
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-3 mb-8 flex-wrap">
          {['all', 'upcoming', 'full'].map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-4 py-2 rounded-lg font-medium transition ${
                filter === tab
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-card border border-border text-foreground hover:bg-muted'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Matches Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMatches.map((match) => (
            <MatchCard key={match.id} match={match} isUserMatch={false} />
          ))}
        </div>
      </main>

      {selectedMatch && (
        <MatchDetailsModal
          match={selectedMatch}
          isEditing={isEditingMatch}
          onClose={() => setSelectedMatch(null)}
        />
      )}

      <Navigation />
    </div>
  )
}
