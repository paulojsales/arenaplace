'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { ArrowLeft, MapPin, Clock, Users, Trophy } from 'lucide-react'
import Link from 'next/link'
import { Navigation } from '@/components/navigation'

export default function CreateMatchPage() {
  const [formData, setFormData] = useState({
    sport: '',
    date: '',
    time: '',
    location: '',
    maxPlayers: '',
    skillLevel: '',
    description: '',
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Match created:', formData)
    alert('Partida criada com sucesso!')
  }

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center gap-4">
          <Link href="/matches" className="hover:opacity-80 transition">
            <ArrowLeft className="w-6 h-6 text-foreground" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-foreground">Criar Nova Partida</h1>
            <p className="text-muted-foreground text-sm mt-1">Organize um novo jogo</p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-2xl mx-auto px-4 py-8">
        <Card className="bg-card border-border p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Sport Selection */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">Esporte</label>
              <select
                name="sport"
                value={formData.sport}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 bg-input border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="">Selecione um esporte</option>
                <option value="Basketball">Basquete</option>
                <option value="Football">Futebol</option>
                <option value="Volleyball">Vôlei</option>
                <option value="Tennis">Tênis</option>
                <option value="Futsal">Futsal</option>
              </select>
            </div>

            {/* Date & Time */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Data</label>
                <Input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                  className="bg-input border-border"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Horário</label>
                <Input
                  type="time"
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  required
                  className="bg-input border-border"
                />
              </div>
            </div>

            {/* Location */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">Localização</label>
              <Input
                type="text"
                name="location"
                placeholder="Nome da arena ou local"
                value={formData.location}
                onChange={handleChange}
                required
                className="bg-input border-border"
              />
            </div>

            {/* Players & Skill Level */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Máx. Jogadores</label>
                <Input
                  type="number"
                  name="maxPlayers"
                  placeholder="Ex: 10"
                  value={formData.maxPlayers}
                  onChange={handleChange}
                  required
                  className="bg-input border-border"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Nível de Habilidade</label>
                <select
                  name="skillLevel"
                  value={formData.skillLevel}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 bg-input border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="">Selecione um nível</option>
                  <option value="Beginner">Iniciante</option>
                  <option value="Intermediate">Intermediário</option>
                  <option value="Advanced">Avançado</option>
                  <option value="All Levels">Todos os Níveis</option>
                </select>
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">Descrição</label>
              <textarea
                name="description"
                placeholder="Descreva a partida, regras especiais, etc."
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
                Criar Partida
              </Button>
              <Link href="/matches" className="flex-1">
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
