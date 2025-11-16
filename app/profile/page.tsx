'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Edit2, Trophy, Users, MapPin, LogOut, Heart, TrendingUp } from 'lucide-react'
import { Navigation } from '@/components/navigation'

export default function ProfilePage() {
  const router = useRouter()
  const [isEditing, setIsEditing] = useState(false)
  const [profile, setProfile] = useState({
    name: 'João Silva',
    email: 'joao.silva@email.com',
    phone: '(11) 99999-9999',
    city: 'São Paulo',
    bio: 'Apaixonado por esportes. Gosto de basquete e futebol.',
    favoritesSports: ['Basketball', 'Football'],
    skillLevel: 'Intermediate',
  })

  const [formData, setFormData] = useState(profile)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSave = () => {
    setProfile(formData)
    setIsEditing(false)
  }

  const stats = [
    { label: 'Partidas Jogadas', value: '24' },
    { label: 'Times', value: '3' },
    { label: 'Ranking', value: '1,250 pts' },
  ]

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-foreground">Meu Perfil</h1>
          <p className="text-muted-foreground text-sm mt-1">Gerencie suas informações</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-2xl mx-auto px-4 py-8">
        {/* Profile Card */}
        <Card className="bg-card border-border p-6 mb-6">
          <div className="flex items-start justify-between mb-6">
            <div>
              <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mb-4">
                <span className="text-2xl font-bold text-primary-foreground">JS</span>
              </div>
              <h2 className="text-2xl font-bold text-foreground">{profile.name}</h2>
              <p className="text-muted-foreground">{profile.email}</p>
            </div>
            {!isEditing && (
              <Button
                onClick={() => setIsEditing(true)}
                className="bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                <Edit2 className="w-4 h-4 mr-2" />
                Editar
              </Button>
            )}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mb-6 pb-6 border-b border-border">
            {stats.map((stat, i) => (
              <div key={i} className="text-center">
                <p className="text-lg font-bold text-primary">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Bio */}
          <p className="text-foreground mb-6">{profile.bio}</p>

          {/* Favorite Sports */}
          <div className="mb-6">
            <p className="text-sm font-semibold text-foreground mb-2">Esportes Favoritos</p>
            <div className="flex gap-2">
              {profile.favoritesSports.map(sport => (
                <span key={sport} className="bg-primary/20 text-primary px-3 py-1 rounded-full text-sm font-medium">
                  {sport}
                </span>
              ))}
            </div>
          </div>
        </Card>

        {/* Edit Form */}
        {isEditing && (
          <Card className="bg-card border-border p-6 mb-6">
            <h3 className="text-lg font-bold text-foreground mb-4">Editar Perfil</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Nome</label>
                <Input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="bg-input border-border"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Email</label>
                <Input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="bg-input border-border"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Telefone</label>
                <Input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="bg-input border-border"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Cidade</label>
                <Input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  className="bg-input border-border"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Bio</label>
                <textarea
                  name="bio"
                  value={formData.bio}
                  onChange={handleChange}
                  className="w-full px-4 py-2 bg-input border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                  rows="3"
                />
              </div>

              <div className="flex gap-4 pt-4">
                <Button
                  onClick={handleSave}
                  className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
                >
                  Salvar Alterações
                </Button>
                <Button
                  onClick={() => {
                    setFormData(profile)
                    setIsEditing(false)
                  }}
                  className="flex-1 bg-muted hover:bg-muted/80 text-muted-foreground font-semibold"
                >
                  Cancelar
                </Button>
              </div>
            </div>
          </Card>
        )}

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-4">
          <Card className="bg-card border-border p-4 hover:border-primary transition cursor-pointer">
            <Heart className="w-6 h-6 text-primary mb-2" />
            <p className="text-sm font-semibold text-foreground">Favoritos</p>
            <p className="text-xs text-muted-foreground">8 partidas salvas</p>
          </Card>
          <Card className="bg-card border-border p-4 hover:border-primary transition cursor-pointer">
            <Trophy className="w-6 h-6 text-primary mb-2" />
            <p className="text-sm font-semibold text-foreground">Realizações</p>
            <p className="text-xs text-muted-foreground">Ver troféus</p>
          </Card>

          <Card 
            className="bg-card border-border p-4 hover:border-primary transition cursor-pointer col-span-2"
            onClick={() => router.push('/rankings')}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <TrendingUp className="w-6 h-6 text-primary" />
                <div>
                  <p className="text-sm font-semibold text-foreground">Rankings</p>
                  <p className="text-xs text-muted-foreground">Ver seu posicionamento</p>
                </div>
              </div>
              <span className="text-primary font-bold text-lg">#42</span>
            </div>
          </Card>
        </div>

        {/* Logout */}
        <div className="mt-8">
          <Button
            className="w-full bg-destructive hover:bg-destructive/90 text-destructive-foreground font-semibold py-2"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Sair
          </Button>
        </div>
      </main>

      <Navigation />
    </div>
  )
}
