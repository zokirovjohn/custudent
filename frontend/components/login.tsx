"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { GraduationCap, User, Shield, BookOpen, Eye, EyeOff } from "lucide-react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/contexts/auth-context"

// Mock user data for authentication
const mockUsers = {
  student123: { password: "password123", role: "student" as const, name: "Aliyev Temur" },
  teacher123: { password: "password123", role: "teacher" as const, name: "Karimova Malika" },
  admin123: { password: "password123", role: "admin" as const, name: "Adminov Admin" },
}

export default function LoginPage() {
  const [formData, setFormData] = useState({
    userId: "",
    password: "",
    role: "",
  })
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const router = useRouter()
  const { login } = useAuth()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const user = mockUsers[formData.userId as keyof typeof mockUsers]

    if (!user || user.password !== formData.password || user.role !== formData.role) {
      setError("Noto'g'ri ID, parol yoki rol tanlangan!")
      setIsLoading(false)
      return
    }

    login({
      id: formData.userId,
      name: user.name,
      role: user.role,
    })

    // Redirect based on role
    switch (user.role) {
      case "student":
        router.push("/dashboard/student")
        break
      case "teacher":
        router.push("/dashboard/teacher")
        break
      case "admin":
        router.push("/dashboard/admin")
        break
      default:
        router.push("/")
    }

    setIsLoading(false)
  }

  const getRoleIcon = (role: string) => {
    switch (role) {
      case "student":
        return <GraduationCap className="h-4 w-4" />
      case "teacher":
        return <BookOpen className="h-4 w-4" />
      case "admin":
        return <Shield className="h-4 w-4" />
      default:
        return <User className="h-4 w-4" />
    }
  }

  const getRoleColor = (role: string) => {
    switch (role) {
      case "student":
        return "from-blue-600 to-purple-600"
      case "teacher":
        return "from-green-600 to-blue-600"
      case "admin":
        return "from-red-600 to-orange-600"
      default:
        return "from-gray-600 to-gray-700"
    }
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-background flex items-center justify-center p-4">
      {/* Animatsiyali gradient fon */}
      <motion.div
        className="absolute inset-0 -z-10 opacity-20"
        animate={{
          background: [
            "radial-gradient(circle at 50% 50%, rgba(59, 130, 246, 0.5) 0%, rgba(147, 51, 234, 0.5) 50%, rgba(0, 0, 0, 0) 100%)",
            "radial-gradient(circle at 30% 70%, rgba(16, 185, 129, 0.5) 0%, rgba(59, 130, 246, 0.5) 50%, rgba(0, 0, 0, 0) 100%)",
            "radial-gradient(circle at 70% 30%, rgba(245, 158, 11, 0.5) 0%, rgba(16, 185, 129, 0.5) 50%, rgba(0, 0, 0, 0) 100%)",
            "radial-gradient(circle at 50% 50%, rgba(59, 130, 246, 0.5) 0%, rgba(147, 51, 234, 0.5) 50%, rgba(0, 0, 0, 0) 100%)",
          ],
        }}
        transition={{ duration: 30, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
      />

      <div className="w-full max-w-md">
        {/* Logo va sarlavha */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="flex aspect-square size-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 text-white">
              <GraduationCap className="size-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">UniverActive</h1>
              <p className="text-sm text-muted-foreground">Talabalar platformasi</p>
            </div>
          </div>
          <Badge className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl">Tizimga kirish</Badge>
        </motion.div>

        {/* Login forma */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Card className="rounded-3xl border-2 shadow-2xl">
            <CardHeader className="text-center pb-4">
              <CardTitle className="text-xl">Hisobingizga kiring</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleLogin} className="space-y-6">
                {/* Rol tanlash */}
                <div className="space-y-2">
                  <Label htmlFor="role">Rol</Label>
                  <Select value={formData.role} onValueChange={(value) => setFormData({ ...formData, role: value })}>
                    <SelectTrigger className="rounded-2xl h-12">
                      <SelectValue placeholder="Rolingizni tanlang" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="student">
                        <div className="flex items-center gap-2">
                          <GraduationCap className="h-4 w-4 text-blue-600" />
                          Talaba
                        </div>
                      </SelectItem>
                      <SelectItem value="teacher">
                        <div className="flex items-center gap-2">
                          <BookOpen className="h-4 w-4 text-green-600" />
                          O'qituvchi
                        </div>
                      </SelectItem>
                      <SelectItem value="admin">
                        <div className="flex items-center gap-2">
                          <Shield className="h-4 w-4 text-red-600" />
                          Superadmin
                        </div>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* User ID */}
                <div className="space-y-2">
                  <Label htmlFor="userId">Foydalanuvchi ID</Label>
                  <Input
                    id="userId"
                    type="text"
                    placeholder="Foydalanuvchi ID ni kiriting"
                    value={formData.userId}
                    onChange={(e) => setFormData({ ...formData, userId: e.target.value })}
                    className="rounded-2xl h-12"
                    required
                  />
                </div>

                {/* Parol */}
                <div className="space-y-2">
                  <Label htmlFor="password">Parol</Label>
                  <div className="relative">
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Parolingizni kiriting"
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      className="rounded-2xl h-12 pr-12"
                      required
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </Button>
                  </div>
                </div>

                {/* Xato xabari */}
                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-3 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-sm"
                  >
                    {error}
                  </motion.div>
                )}

                {/* Login tugmasi */}
                <Button
                  type="submit"
                  disabled={isLoading || !formData.userId || !formData.password || !formData.role}
                  className={`w-full h-12 rounded-2xl bg-gradient-to-r ${getRoleColor(formData.role)} text-white hover:opacity-90 transition-all duration-300`}
                >
                  {isLoading ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Kuting...
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      {getRoleIcon(formData.role)}
                      Kirish
                    </div>
                  )}
                </Button>
              </form>

              {/* Demo ma'lumotlari */}
              <div className="mt-6 p-4 rounded-2xl bg-muted/50">
                <p className="text-sm font-medium mb-2">Demo hisoblar:</p>
                <div className="space-y-1 text-xs text-muted-foreground">
                  <p>
                    <strong>Talaba:</strong> student123 / password123
                  </p>
                  <p>
                    <strong>O'qituvchi:</strong> teacher123 / password123
                  </p>
                  <p>
                    <strong>Admin:</strong> admin123 / password123
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}
