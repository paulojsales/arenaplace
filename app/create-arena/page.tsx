'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { ArrowLeft, MapPin, Users } from 'lucide-react'
import Link from 'next/link'
import { Navigation } from '@/components/navigation'

export default function CreateArenaPage() {
  const [formData, setFormData] = useState({
    arenaName: '',
    city: '',
    address: '',
    sports: [],
    capacity: '',
    phone: '',
    description: '',
  })

  const [showCreatedArenas, setShowCreatedArenas] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSportToggle = (sport) => {
    setFormData(prev => ({
      ...prev,
      sports: prev.sports.includes(sport)
        ? prev.sports.filter(s => s !== sport)
        : [...prev.sports, sport]
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Arena created:', formData)
    alert('Arena criada com sucesso!')
  }

  const sports = ['Basketball', 'Football', 'Volleyball', 'Tennis', 'Futsal']

  const userCreatedArenas = [
    {
      id: 1,
      name: 'Central Sports Complex',
      sports: ['Basketball', 'Volleyball'],
      capacity: 100,
      address: 'Rua Principal, 123 - São Paulo',
      createdBy: 'You',
    },
    {
      id: 2,
      name: 'Riverside Football Field',
      sports: ['Football', 'Futsal'],
      capacity: 150,
      address: 'Avenida Ribeirão, 456 - São Paulo',
      createdBy: 'You',
    },
  ]

  const userFavoriteArenas = [
    {
      id: 3,
      name: 'Downtown Tennis Club',
      sports: ['Tennis'],
      capacity: 50,
      address: 'Rua Centro, 789 - São Paulo',
      createdBy: 'Carlos Lima',
    },
    {
      id: 4,
      name: 'Beach Volleyball Arena',
      sports: ['Volleyball'],
      capacity: 80,
      address: 'Praia Oeste, 321 - Santos',
      createdBy: 'Ana Costa',
    },
  ]

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center gap-4">
          <Link href="/arenas" className="hover:opacity-80 transition">
            <ArrowLeft className="w-6 h-6 text-foreground" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-foreground">Registrar Nova Arena</h1>
            <p className="text-muted-foreground text-sm mt-1">Adicione seu espaço de esportes</p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-2xl mx-auto px-4 py-8">
        {(userCreatedArenas.length > 0 || userFavoriteArenas.length > 0) && (
          <div className="mb-8">
            <Button
              onClick={() => setShowCreatedArenas(!showCreatedArenas)}
              variant="outline"
              className="border-primary text-primary hover:bg-primary/10"
            >
              {showCreatedArenas ? 'Hide Saved Arenas' : 'View Your Arenas'}
            </Button>
          </div>
        )}

        {showCreatedArenas && (
          <div className="mb-12 space-y-8">
            {/* Created Arenas */}
            {userCreatedArenas.length > 0 && (
              <div>
                <h2 className="text-lg font-bold text-foreground mb-4">Arenas que você criou</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {userCreatedArenas.map((arena) => (
                    <Card key={arena.id} className="bg-card border-border p-4 hover:border-primary transition">
                      <h3 className="text-lg font-bold text-foreground mb-2">{arena.name}</h3>
                      <div className="space-y-2 mb-4">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <MapPin className="w-4 h-4 text-primary" />
                          {arena.address}
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Users className="w-4 h-4 text-primary" />
                          Capacidade: {arena.capacity}
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {arena.sports.map((sport) => (
                            <span
                              key={sport}
                              className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full font-semibold"
                            >
                              {sport}
                            </span>
                          ))}
                        </div>
                      </div>
                      <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                        Edit Arena
                      </Button>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {/* Favorite Arenas */}
            {userFavoriteArenas.length > 0 && (
              <div>
                <h2 className="text-lg font-bold text-foreground mb-4">Arenas que você joga regularmente</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {userFavoriteArenas.map((arena) => (
                    <Card key={arena.id} className="bg-card border-border p-4 hover:border-accent transition">
                      <h3 className="text-lg font-bold text-foreground mb-2">{arena.name}</h3>
                      <p className="text-xs text-muted-foreground mb-3">by {arena.createdBy}</p>
                      <div className="space-y-2 mb-4">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <MapPin className="w-4 h-4 text-primary" />
                          {arena.address}
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Users className="w-4 h-4 text-primary" />
                          Capacidade: {arena.capacity}
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {arena.sports.map((sport) => (
                            <span
                              key={sport}
                              className="px-2 py-1 bg-accent/10 text-accent text-xs rounded-full font-semibold"
                            >
                              {sport}
                            </span>
                          ))}
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        <Card className="bg-card border-border p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Arena Name */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">Nome da Arena</label>
              <Input
                type="text"
                name="arenaName"
                placeholder="Ex: Central Sports Complex"
                value={formData.arenaName}
                onChange={handleChange}
                required
                className="bg-input border-border"
              />
            </div>

            {/* City */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">Cidade</label>
              <Input
                type="text"
                name="city"
                placeholder="Ex: São Paulo"
                value={formData.city}
                onChange={handleChange}
                required
                className="bg-input border-border"
              />
            </div>

            {/* Address */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">Endereço</label>
              <Input
                type="text"
                name="address"
                placeholder="Rua, número, complemento"
                value={formData.address}
                onChange={handleChange}
                required
                className="bg-input border-border"
              />
            </div>

            {/* Sports Available */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-3">Esportes Disponíveis</label>
              <div className="grid grid-cols-2 gap-2">
                {sports.map(sport => (
                  <button
                    key={sport}
                    type="button"
                    onClick={() => handleSportToggle(sport)}
                    className={`px-4 py-2 rounded-lg font-medium transition ${
                      formData.sports.includes(sport)
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-card border border-border text-foreground hover:bg-muted'
                    }`}
                  >
                    {sport}
                  </button>
                ))}
              </div>
            </div>

            {/* Capacity */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">Capacidade (jogadores)</label>
              <Input
                type="number"
                name="capacity"
                placeholder="Ex: 50"
                value={formData.capacity}
                onChange={handleChange}
                required
                className="bg-input border-border"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">Telefone</label>
              <Input
                type="tel"
                name="phone"
                placeholder="Ex: (11) 99999-9999"
                value={formData.phone}
                onChange={handleChange}
                className="bg-input border-border"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">Descrição</label>
              <textarea
                name="description"
                placeholder="Descreva as instalações, amenidades, etc."
                value={formData.description}
                onChange={handleChange}
                className="w-full px-4 py-2 bg-input border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                rows="4"
              />
            </div>

            {/* Submit Button */}
            <div className="flex gap-4">
              <Button
                type="submit"
                className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-2"
              >
                Registrar Arena
              </Button>
              <Link href="/arenas" className="flex-1">
                <Button
                  type="button"
                  className="w-full bg-muted hover:bg-muted/80 text-muted-foreground font-semibold py-2"
                >
                  Cancelar
                </Button>
              </Link>
            </div>
          </form>
        </Card>
      </main>

      <Navigation />
    </div>
  )
}
