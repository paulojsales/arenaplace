'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { MapPin, Star, Clock, DollarSign, Users, Edit2, Calendar } from 'lucide-react'
import { Navigation } from '@/components/navigation'
import Link from 'next/link'

export default function ArenasPage() {
  const [filter, setFilter] = useState('all')
  const [viewMode, setViewMode] = useState('all')
  const [selectedArena, setSelectedArena] = useState(null)
  const [showEditModal, setShowEditModal] = useState(false)
  const [showScheduleModal, setShowScheduleModal] = useState(false)
  const [editFormData, setEditFormData] = useState({
    name: '',
    pricePerHour: '',
    openTime: '',
    closeTime: '',
  })
  const [schedules, setSchedules] = useState({
    101: [
      { day: 'Monday', startTime: '6:00 AM', endTime: '10:00 PM', available: true },
      { day: 'Tuesday', startTime: '6:00 AM', endTime: '10:00 PM', available: true },
      { day: 'Wednesday', startTime: '6:00 AM', endTime: '10:00 PM', available: true },
      { day: 'Thursday', startTime: '6:00 AM', endTime: '10:00 PM', available: true },
      { day: 'Friday', startTime: '6:00 AM', endTime: '11:00 PM', available: true },
      { day: 'Saturday', startTime: '8:00 AM', endTime: '11:00 PM', available: true },
      { day: 'Sunday', startTime: '8:00 AM', endTime: '10:00 PM', available: true },
    ]
  })

  const userCreatedArenas = [
    {
      id: 101,
      name: 'My Basketball Court',
      type: 'Basketball',
      rating: 4.5,
      reviews: 32,
      address: 'Downtown - My Location',
      sports: ['Basketball'],
      pricePerHour: '$40',
      openTime: '6:00 AM',
      closeTime: '10:00 PM',
      image: '/indoor-basketball-arena.png',
    },
  ]

  const userFavoriteArenas = [
    {
      id: 102,
      name: 'Central Park Courts',
      type: 'Multi-Sport',
      rating: 4.8,
      reviews: 124,
      address: 'Downtown - Central Park',
      sports: ['Basketball', 'Volleyball', 'Tennis'],
      pricePerHour: '$45',
      openTime: '6:00 AM',
      closeTime: '11:00 PM',
      image: '/indoor-basketball-arena.png',
    },
    {
      id: 103,
      name: 'Riverside Sports Field',
      type: 'Football/Soccer',
      rating: 4.6,
      reviews: 98,
      address: 'Riverside - Sports Complex',
      sports: ['Football', 'Soccer'],
      pricePerHour: '$50',
      openTime: '7:00 AM',
      closeTime: '10:00 PM',
      image: '/football-field-stadium.jpg',
    },
  ]

  const allArenas = [
    {
      id: 1,
      name: 'Central Park Courts',
      type: 'Multi-Sport',
      rating: 4.8,
      reviews: 124,
      address: 'Downtown - Central Park',
      sports: ['Basketball', 'Volleyball', 'Tennis'],
      pricePerHour: '$45',
      openTime: '6:00 AM',
      closeTime: '11:00 PM',
      image: '/indoor-basketball-arena.png',
    },
    {
      id: 2,
      name: 'Riverside Sports Field',
      type: 'Football/Soccer',
      rating: 4.6,
      reviews: 98,
      address: 'Riverside - Sports Complex',
      sports: ['Football', 'Soccer'],
      pricePerHour: '$50',
      openTime: '7:00 AM',
      closeTime: '10:00 PM',
      image: '/football-field-stadium.jpg',
    },
    {
      id: 3,
      name: 'Beach Volleyball Club',
      type: 'Volleyball',
      rating: 4.9,
      reviews: 156,
      address: 'Beach Area - West Coast',
      sports: ['Volleyball'],
      pricePerHour: '$35',
      openTime: '8:00 AM',
      closeTime: '9:00 PM',
      image: '/beach-volleyball-court.png',
    },
    {
      id: 4,
      name: 'Downtown Tennis Club',
      type: 'Tennis',
      rating: 4.7,
      reviews: 89,
      address: 'Downtown - Sports District',
      sports: ['Tennis'],
      pricePerHour: '$60',
      openTime: '6:00 AM',
      closeTime: '10:00 PM',
      image: '/tennis-court-club.jpg',
    },
  ]

  const types = ['All', 'Multi-Sport', 'Football/Soccer', 'Volleyball', 'Tennis']

  const ArenaCard = ({ arena, isOwned = false }) => (
    <Card className="bg-card border-border overflow-hidden hover:border-primary transition">
      <div className="grid grid-cols-2 gap-4">
        {/* Arena Image */}
        <div className="relative h-48 bg-muted overflow-hidden md:col-span-1">
          <img
            src={arena.image || "/placeholder.svg"}
            alt={arena.name}
            className="w-full h-full object-cover hover:scale-105 transition"
          />
        </div>

        {/* Arena Info */}
        <div className="p-4 flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-bold text-foreground mb-1">{arena.name}</h3>
            <div className="flex items-center gap-2 mb-3">
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-primary text-primary" />
                <span className="font-semibold text-foreground">{arena.rating}</span>
              </div>
              <span className="text-xs text-muted-foreground">({arena.reviews} reviews)</span>
            </div>
          </div>

          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2 text-muted-foreground">
              <MapPin className="w-4 h-4 text-primary" />
              <span className="text-xs">{arena.address}</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Clock className="w-4 h-4 text-primary" />
              <span className="text-xs">{arena.openTime} - {arena.closeTime}</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <DollarSign className="w-4 h-4 text-primary" />
              <span className="text-xs font-semibold">{arena.pricePerHour}/hour</span>
            </div>
          </div>
        </div>
      </div>

      {/* Sports Tags */}
      <div className="px-4 py-3 border-t border-border flex flex-wrap gap-2">
        {arena.sports.map((sport) => (
          <span key={sport} className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">
            {sport}
          </span>
        ))}
      </div>

      {/* Action Buttons */}
      <div className="px-4 py-3 flex gap-2">
        {isOwned ? (
          <>
            <Button 
              onClick={() => {
                setSelectedArena(arena)
                setEditFormData({
                  name: arena.name,
                  pricePerHour: arena.pricePerHour,
                  openTime: arena.openTime,
                  closeTime: arena.closeTime,
                })
                setShowEditModal(true)
              }}
              className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold flex items-center gap-2"
            >
              <Edit2 className="w-4 h-4" />
              Edit Info
            </Button>
            <Button 
              onClick={() => {
                setSelectedArena(arena)
                setShowScheduleModal(true)
              }}
              variant="outline" 
              className="flex-1 bg-transparent border-border text-foreground hover:bg-muted flex items-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              Schedule
            </Button>
          </>
        ) : (
          <>
            <Button className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold">
              Book Now
            </Button>
            <Button variant="outline" className="flex-1 bg-transparent border-border text-foreground hover:bg-muted">
              Details
            </Button>
          </>
        )}
      </div>
    </Card>
  )

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Arenas</h1>
            <p className="text-muted-foreground text-sm mt-1">Find and book sports facilities</p>
          </div>
          <Link href="/create-arena">
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
              Create Arena
            </Button>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex gap-2 mb-8 flex-wrap">
          <button
            onClick={() => setViewMode('all')}
            className={`px-4 py-2 rounded-lg font-medium transition ${
              viewMode === 'all'
                ? 'bg-primary text-primary-foreground'
                : 'bg-card border border-border text-foreground hover:bg-muted'
            }`}
          >
            All Arenas
          </button>
          <button
            onClick={() => setViewMode('created')}
            className={`px-4 py-2 rounded-lg font-medium transition ${
              viewMode === 'created'
                ? 'bg-primary text-primary-foreground'
                : 'bg-card border border-border text-foreground hover:bg-muted'
            }`}
          >
            My Arenas
          </button>
          <button
            onClick={() => setViewMode('favorites')}
            className={`px-4 py-2 rounded-lg font-medium transition ${
              viewMode === 'favorites'
                ? 'bg-primary text-primary-foreground'
                : 'bg-card border border-border text-foreground hover:bg-muted'
            }`}
          >
            Where I Play
          </button>
        </div>

        {/* Filter by Type - only show for "All Arenas" view */}
        {viewMode === 'all' && (
          <div className="flex gap-2 mb-8 flex-wrap">
            {types.map((type) => (
              <button
                key={type}
                onClick={() => setFilter(type === 'All' ? 'all' : type)}
                className={`px-4 py-2 rounded-lg font-medium transition ${
                  (type === 'All' && filter === 'all') || filter === type
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-card border border-border text-foreground hover:bg-muted'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        )}

        {/* Arenas Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {viewMode === 'all' && allArenas.map((arena) => (
            <ArenaCard key={arena.id} arena={arena} isOwned={false} />
          ))}
          {viewMode === 'created' && userCreatedArenas.map((arena) => (
            <ArenaCard key={arena.id} arena={arena} isOwned={true} />
          ))}
          {viewMode === 'favorites' && userFavoriteArenas.map((arena) => (
            <ArenaCard key={arena.id} arena={arena} isOwned={false} />
          ))}
        </div>
      </main>

      {showEditModal && selectedArena && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="bg-card border-border w-full max-w-md">
            <div className="p-6">
              <h2 className="text-xl font-bold text-foreground mb-4">Edit Arena Info</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-foreground block mb-2">Arena Name</label>
                  <input
                    type="text"
                    value={editFormData.name}
                    onChange={(e) => setEditFormData({ ...editFormData, name: e.target.value })}
                    className="w-full px-3 py-2 bg-muted border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-foreground block mb-2">Price Per Hour</label>
                  <input
                    type="text"
                    value={editFormData.pricePerHour}
                    onChange={(e) => setEditFormData({ ...editFormData, pricePerHour: e.target.value })}
                    className="w-full px-3 py-2 bg-muted border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-foreground block mb-2">Open Time</label>
                    <input
                      type="time"
                      value={editFormData.openTime}
                      onChange={(e) => setEditFormData({ ...editFormData, openTime: e.target.value })}
                      className="w-full px-3 py-2 bg-muted border border-border rounded-lg text-foreground focus:outline-none focus:border-primary"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium text-foreground block mb-2">Close Time</label>
                    <input
                      type="time"
                      value={editFormData.closeTime}
                      onChange={(e) => setEditFormData({ ...editFormData, closeTime: e.target.value })}
                      className="w-full px-3 py-2 bg-muted border border-border rounded-lg text-foreground focus:outline-none focus:border-primary"
                    />
                  </div>
                </div>
              </div>

              <div className="flex gap-2 mt-6">
                <Button
                  onClick={() => setShowEditModal(false)}
                  variant="outline"
                  className="flex-1 bg-transparent border-border text-foreground hover:bg-muted"
                >
                  Cancel
                </Button>
                <Button
                  onClick={() => {
                    setShowEditModal(false)
                  }}
                  className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
                >
                  Save Changes
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}

      {showScheduleModal && selectedArena && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="bg-card border-border w-full max-w-md max-h-96 overflow-y-auto">
            <div className="p-6">
              <h2 className="text-xl font-bold text-foreground mb-4">Set Use Hours</h2>
              
              <div className="space-y-3">
                {schedules[selectedArena.id]?.map((schedule, idx) => (
                  <div key={idx} className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                    <div className="flex-1">
                      <p className="font-medium text-foreground">{schedule.day}</p>
                      <p className="text-xs text-muted-foreground">{schedule.startTime} - {schedule.endTime}</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={schedule.available}
                      onChange={(e) => {
                        const newSchedules = { ...schedules }
                        newSchedules[selectedArena.id][idx].available = e.target.checked
                        setSchedules(newSchedules)
                      }}
                      className="w-4 h-4"
                    />
                  </div>
                ))}
              </div>

              <div className="flex gap-2 mt-6">
                <Button
                  onClick={() => setShowScheduleModal(false)}
                  variant="outline"
                  className="flex-1 bg-transparent border-border text-foreground hover:bg-muted"
                >
                  Cancel
                </Button>
                <Button
                  onClick={() => {
                    setShowScheduleModal(false)
                  }}
                  className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
                >
                  Save Schedule
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}

      <Navigation />
    </div>
  )
}
