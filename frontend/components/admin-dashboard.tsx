"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Users, Calendar, FileText, Settings, Plus, Edit, Trash2, LogOut } from "lucide-react"
import { createUser, createEvent, createAnnouncement, signOut } from "@/lib/admin-actions"
import { useActionState } from "react"

export default function AdminDashboard() {
  const [users, setUsers] = useState([])
  const [events, setEvents] = useState([])
  const [announcements, setAnnouncements] = useState([])
  const [applications, setApplications] = useState([])

  const [createUserState, createUserAction] = useActionState(createUser, null)
  const [createEventState, createEventAction] = useActionState(createEvent, null)
  const [createAnnouncementState, createAnnouncementAction] = useActionState(createAnnouncement, null)

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      // Fetch users
      const usersRes = await fetch("/api/admin/users")
      const usersData = await usersRes.json()
      setUsers(usersData)

      // Fetch events
      const eventsRes = await fetch("/api/admin/events")
      const eventsData = await eventsRes.json()
      setEvents(eventsData)

      // Fetch announcements
      const announcementsRes = await fetch("/api/admin/announcements")
      const announcementsData = await announcementsRes.json()
      setAnnouncements(announcementsData)

      // Fetch applications
      const applicationsRes = await fetch("/api/admin/applications")
      const applicationsData = await applicationsRes.json()
      setApplications(applicationsData)
    } catch (error) {
      console.error("Error fetching data:", error)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-900 via-orange-800 to-yellow-700">
      <div className="container mx-auto p-6">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">Admin Panel</h1>
            <p className="text-orange-200">UniverActive tizimini boshqarish</p>
          </div>
          <Button
            onClick={() => signOut()}
            variant="outline"
            className="bg-white/10 border-white/20 text-white hover:bg-white/20"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Chiqish
          </Button>
        </div>

        <Tabs defaultValue="users" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 bg-white/10 backdrop-blur-lg border-white/20">
            <TabsTrigger value="users" className="data-[state=active]:bg-white/20">
              <Users className="w-4 h-4 mr-2" />
              Foydalanuvchilar
            </TabsTrigger>
            <TabsTrigger value="events" className="data-[state=active]:bg-white/20">
              <Calendar className="w-4 h-4 mr-2" />
              Tadbirlar
            </TabsTrigger>
            <TabsTrigger value="announcements" className="data-[state=active]:bg-white/20">
              <FileText className="w-4 h-4 mr-2" />
              E'lonlar
            </TabsTrigger>
            <TabsTrigger value="applications" className="data-[state=active]:bg-white/20">
              <Settings className="w-4 h-4 mr-2" />
              Arizalar
            </TabsTrigger>
          </TabsList>

          {/* Users Tab */}
          <TabsContent value="users" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-white">Foydalanuvchilar</h2>
              <Dialog>
                <DialogTrigger asChild>
                  <Button className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700">
                    <Plus className="w-4 h-4 mr-2" />
                    Yangi foydalanuvchi
                  </Button>
                </DialogTrigger>
                <DialogContent className="bg-white/10 backdrop-blur-lg border-white/20 text-white">
                  <DialogHeader>
                    <DialogTitle>Yangi foydalanuvchi qo'shish</DialogTitle>
                    <DialogDescription className="text-gray-300">
                      Yangi foydalanuvchi ma'lumotlarini kiriting
                    </DialogDescription>
                  </DialogHeader>
                  <form action={createUserAction} className="space-y-4">
                    {createUserState?.error && (
                      <div className="bg-red-500/20 border border-red-500/50 text-red-200 px-4 py-3 rounded-lg">
                        {createUserState.error}
                      </div>
                    )}
                    {createUserState?.success && (
                      <div className="bg-green-500/20 border border-green-500/50 text-green-200 px-4 py-3 rounded-lg">
                        {createUserState.success}
                      </div>
                    )}
                    <div className="space-y-2">
                      <Label htmlFor="fullName">To'liq ism</Label>
                      <Input
                        id="fullName"
                        name="fullName"
                        placeholder="Ism Familiya"
                        className="bg-white/10 border-white/20 text-white"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="email@example.com"
                        className="bg-white/10 border-white/20 text-white"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="password">Parol</Label>
                      <Input
                        id="password"
                        name="password"
                        type="password"
                        placeholder="••••••••"
                        className="bg-white/10 border-white/20 text-white"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="role">Rol</Label>
                      <Select name="role" defaultValue="student">
                        <SelectTrigger className="bg-white/10 border-white/20 text-white">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="student">Talaba</SelectItem>
                          <SelectItem value="teacher">O'qituvchi</SelectItem>
                          <SelectItem value="admin">Admin</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <Button type="submit" className="w-full bg-gradient-to-r from-green-600 to-blue-600">
                      Foydalanuvchi yaratish
                    </Button>
                  </form>
                </DialogContent>
              </Dialog>
            </div>

            <div className="grid gap-4">
              {users.map((user: any) => (
                <Card key={user.id} className="bg-white/10 backdrop-blur-lg border-white/20">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-center">
                      <div>
                        <h3 className="text-lg font-semibold text-white">{user.full_name}</h3>
                        <p className="text-gray-300">{user.email}</p>
                        <Badge variant="secondary" className="mt-2">
                          {user.role === "student" ? "Talaba" : user.role === "teacher" ? "O'qituvchi" : "Admin"}
                        </Badge>
                      </div>
                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline" className="border-white/20 text-white bg-transparent">
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="outline" className="border-red-500/50 text-red-300 bg-transparent">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Events Tab */}
          <TabsContent value="events" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-white">Tadbirlar</h2>
              <Dialog>
                <DialogTrigger asChild>
                  <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
                    <Plus className="w-4 h-4 mr-2" />
                    Yangi tadbir
                  </Button>
                </DialogTrigger>
                <DialogContent className="bg-white/10 backdrop-blur-lg border-white/20 text-white">
                  <DialogHeader>
                    <DialogTitle>Yangi tadbir yaratish</DialogTitle>
                    <DialogDescription className="text-gray-300">Tadbir ma'lumotlarini kiriting</DialogDescription>
                  </DialogHeader>
                  <form action={createEventAction} className="space-y-4">
                    {createEventState?.error && (
                      <div className="bg-red-500/20 border border-red-500/50 text-red-200 px-4 py-3 rounded-lg">
                        {createEventState.error}
                      </div>
                    )}
                    {createEventState?.success && (
                      <div className="bg-green-500/20 border border-green-500/50 text-green-200 px-4 py-3 rounded-lg">
                        {createEventState.success}
                      </div>
                    )}
                    <div className="space-y-2">
                      <Label htmlFor="eventTitle">Tadbir nomi</Label>
                      <Input
                        id="eventTitle"
                        name="title"
                        placeholder="Tadbir nomi"
                        className="bg-white/10 border-white/20 text-white"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="eventDescription">Tavsif</Label>
                      <Textarea
                        id="eventDescription"
                        name="description"
                        placeholder="Tadbir haqida ma'lumot"
                        className="bg-white/10 border-white/20 text-white"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="eventDate">Sana</Label>
                      <Input
                        id="eventDate"
                        name="date"
                        type="datetime-local"
                        className="bg-white/10 border-white/20 text-white"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="eventLocation">Joylashuv</Label>
                      <Input
                        id="eventLocation"
                        name="location"
                        placeholder="Tadbir joyi"
                        className="bg-white/10 border-white/20 text-white"
                        required
                      />
                    </div>
                    <Button type="submit" className="w-full bg-gradient-to-r from-purple-600 to-pink-600">
                      Tadbir yaratish
                    </Button>
                  </form>
                </DialogContent>
              </Dialog>
            </div>

            <div className="grid gap-4">
              {events.map((event: any) => (
                <Card key={event.id} className="bg-white/10 backdrop-blur-lg border-white/20">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-lg font-semibold text-white">{event.title}</h3>
                        <p className="text-gray-300 mt-2">{event.description}</p>
                        <div className="flex items-center space-x-4 mt-4 text-sm text-gray-400">
                          <span>📅 {new Date(event.date).toLocaleDateString("uz-UZ")}</span>
                          <span>📍 {event.location}</span>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline" className="border-white/20 text-white bg-transparent">
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="outline" className="border-red-500/50 text-red-300 bg-transparent">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Announcements Tab */}
          <TabsContent value="announcements" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-white">E'lonlar</h2>
              <Dialog>
                <DialogTrigger asChild>
                  <Button className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700">
                    <Plus className="w-4 h-4 mr-2" />
                    Yangi e'lon
                  </Button>
                </DialogTrigger>
                <DialogContent className="bg-white/10 backdrop-blur-lg border-white/20 text-white">
                  <DialogHeader>
                    <DialogTitle>Yangi e'lon yaratish</DialogTitle>
                    <DialogDescription className="text-gray-300">E'lon ma'lumotlarini kiriting</DialogDescription>
                  </DialogHeader>
                  <form action={createAnnouncementAction} className="space-y-4">
                    {createAnnouncementState?.error && (
                      <div className="bg-red-500/20 border border-red-500/50 text-red-200 px-4 py-3 rounded-lg">
                        {createAnnouncementState.error}
                      </div>
                    )}
                    {createAnnouncementState?.success && (
                      <div className="bg-green-500/20 border border-green-500/50 text-green-200 px-4 py-3 rounded-lg">
                        {createAnnouncementState.success}
                      </div>
                    )}
                    <div className="space-y-2">
                      <Label htmlFor="announcementTitle">Sarlavha</Label>
                      <Input
                        id="announcementTitle"
                        name="title"
                        placeholder="E'lon sarlavhasi"
                        className="bg-white/10 border-white/20 text-white"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="announcementContent">Matn</Label>
                      <Textarea
                        id="announcementContent"
                        name="content"
                        placeholder="E'lon matni"
                        className="bg-white/10 border-white/20 text-white min-h-[120px]"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="announcementType">Turi</Label>
                      <Select name="type" defaultValue="general">
                        <SelectTrigger className="bg-white/10 border-white/20 text-white">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="general">Umumiy</SelectItem>
                          <SelectItem value="competition">Tanlov</SelectItem>
                          <SelectItem value="event">Tadbir</SelectItem>
                          <SelectItem value="urgent">Shoshilinch</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <Button type="submit" className="w-full bg-gradient-to-r from-blue-600 to-cyan-600">
                      E'lon yaratish
                    </Button>
                  </form>
                </DialogContent>
              </Dialog>
            </div>

            <div className="grid gap-4">
              {announcements.map((announcement: any) => (
                <Card key={announcement.id} className="bg-white/10 backdrop-blur-lg border-white/20">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <h3 className="text-lg font-semibold text-white">{announcement.title}</h3>
                          <Badge
                            variant={announcement.type === "urgent" ? "destructive" : "secondary"}
                            className="text-xs"
                          >
                            {announcement.type === "general"
                              ? "Umumiy"
                              : announcement.type === "competition"
                                ? "Tanlov"
                                : announcement.type === "event"
                                  ? "Tadbir"
                                  : "Shoshilinch"}
                          </Badge>
                        </div>
                        <p className="text-gray-300">{announcement.content}</p>
                        <p className="text-sm text-gray-400 mt-2">
                          {new Date(announcement.created_at).toLocaleDateString("uz-UZ")}
                        </p>
                      </div>
                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline" className="border-white/20 text-white bg-transparent">
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="outline" className="border-red-500/50 text-red-300 bg-transparent">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Applications Tab */}
          <TabsContent value="applications" className="space-y-6">
            <h2 className="text-2xl font-bold text-white">Arizalar</h2>
            <div className="grid gap-4">
              {applications.map((application: any) => (
                <Card key={application.id} className="bg-white/10 backdrop-blur-lg border-white/20">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-lg font-semibold text-white">{application.title}</h3>
                        <p className="text-gray-300 mt-2">{application.description}</p>
                        <div className="flex items-center space-x-4 mt-4 text-sm text-gray-400">
                          <span>👤 {application.user?.full_name}</span>
                          <span>📅 {new Date(application.created_at).toLocaleDateString("uz-UZ")}</span>
                          <Badge
                            variant={
                              application.status === "pending"
                                ? "secondary"
                                : application.status === "approved"
                                  ? "default"
                                  : "destructive"
                            }
                          >
                            {application.status === "pending"
                              ? "Kutilmoqda"
                              : application.status === "approved"
                                ? "Tasdiqlangan"
                                : "Rad etilgan"}
                          </Badge>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <Button size="sm" className="bg-green-600 hover:bg-green-700">
                          Tasdiqlash
                        </Button>
                        <Button size="sm" variant="outline" className="border-red-500/50 text-red-300 bg-transparent">
                          Rad etish
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
